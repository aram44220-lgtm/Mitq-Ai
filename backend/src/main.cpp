#include <algorithm>
#include <cctype>
#include <chrono>
#include <cstdlib>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <map>
#include <mutex>
#include <optional>
#include <sstream>
#include <string>
#include <thread>
#include <vector>

#ifndef CPPHTTPLIB_OPENSSL_SUPPORT
#define CPPHTTPLIB_OPENSSL_SUPPORT
#endif
#include <httplib.h>
#include "json.hpp"

using json = nlohmann::json;

namespace {

struct Config {
  std::string firebase_api_key;
  std::string firebase_project_id;
  std::string ai_1_kind;
  std::string ai_1_base_url;
  std::string ai_1_key;
  std::string ai_1_model;
  std::string ai_2_kind;
  std::string ai_2_base_url;
  std::string ai_2_key;
  std::string ai_2_model;
  std::string ai_3_kind;
  std::string ai_3_base_url;
  std::string ai_3_key;
  std::string ai_3_model;
  std::string mymemory_email;
  std::string deepl_api_key;
  std::string wolfram_app_id;
  std::string ocr_space_api_key;
  std::string ocr_space_engine = "3";
  std::string allowed_origin = "http://localhost:3000";
  int port = 8080;
};

std::string trim(std::string value) {
  const auto first = value.find_first_not_of(" \t\r\n");
  if (first == std::string::npos) return {};
  const auto last = value.find_last_not_of(" \t\r\n");
  value = value.substr(first, last - first + 1);
  if (value.size() >= 2 && value.front() == '"' && value.back() == '"') {
    value = value.substr(1, value.size() - 2);
  }
  return value;
}

void loadDotEnv(const std::string& path) {
  std::ifstream file(path);
  if (!file) return;
  std::string line;
  while (std::getline(file, line)) {
    line = trim(line);
    if (line.empty() || line.front() == '#') continue;
    const auto separator = line.find('=');
    if (separator == std::string::npos) continue;
    const auto key = trim(line.substr(0, separator));
    const auto value = trim(line.substr(separator + 1));
    if (!key.empty() && std::getenv(key.c_str()) == nullptr) {
#ifdef _WIN32
      _putenv_s(key.c_str(), value.c_str());
#else
      setenv(key.c_str(), value.c_str(), 0);
#endif
    }
  }
}

std::string env(const char* key, const std::string& fallback = {}) {
  const char* value = std::getenv(key);
  return value ? std::string(value) : fallback;
}

Config readConfig() {
  Config config;
  config.firebase_api_key = env("FIREBASE_WEB_API_KEY");
  config.firebase_project_id = env("FIREBASE_PROJECT_ID");
  config.ai_1_kind = env("AI_PROVIDER_1_KIND", "openai_compatible");
  config.ai_1_base_url = env("AI_PROVIDER_1_BASE_URL");
  config.ai_1_key = env("AI_PROVIDER_1_API_KEY");
  config.ai_1_model = env("AI_PROVIDER_1_MODEL");
  config.ai_2_kind = env("AI_PROVIDER_2_KIND", "openai_compatible");
  config.ai_2_base_url = env("AI_PROVIDER_2_BASE_URL");
  config.ai_2_key = env("AI_PROVIDER_2_API_KEY");
  config.ai_2_model = env("AI_PROVIDER_2_MODEL");
  config.ai_3_kind = env("AI_PROVIDER_3_KIND", "openai_compatible");
  config.ai_3_base_url = env("AI_PROVIDER_3_BASE_URL");
  config.ai_3_key = env("AI_PROVIDER_3_API_KEY");
  config.ai_3_model = env("AI_PROVIDER_3_MODEL");
  config.mymemory_email = env("MYMEMORY_EMAIL");
  config.deepl_api_key = env("DEEPL_API_KEY");
  config.wolfram_app_id = env("WOLFRAM_APP_ID");
  config.ocr_space_api_key = env("OCR_SPACE_API_KEY");
  const std::string ocrEngine = trim(env("OCR_SPACE_ENGINE", "3"));
  config.ocr_space_engine = (ocrEngine == "2" || ocrEngine == "3") ? ocrEngine : "3";
  config.allowed_origin = env("CORS_ALLOWED_ORIGIN", "http://localhost:3000");
  try {
    config.port = std::stoi(env("PORT", "8080"));
  } catch (...) {
    config.port = 8080;
  }
  return config;
}

void jsonResponse(httplib::Response& response, int status, const json& payload) {
  response.status = status;
  response.set_content(payload.dump(), "application/json; charset=UTF-8");
}

std::optional<json> parseBody(const httplib::Request& request, httplib::Response& response) {
  try {
    return json::parse(request.body.empty() ? "{}" : request.body);
  } catch (...) {
    jsonResponse(response, 400, {{"error", "invalid_json"}});
    return std::nullopt;
  }
}

std::string urlEncode(const std::string& value) {
  std::ostringstream encoded;
  encoded.fill('0');
  encoded << std::hex;
  for (const unsigned char character : value) {
    if ((character >= 'a' && character <= 'z') ||
        (character >= 'A' && character <= 'Z') ||
        (character >= '0' && character <= '9') || character == '-' || character == '_' ||
        character == '.' || character == '~') {
      encoded << character;
    } else {
      encoded << '%' << std::uppercase << std::setw(2) << static_cast<int>(character)
              << std::nouppercase;
    }
  }
  return encoded.str();
}

std::string lowerAscii(std::string value) {
  std::transform(value.begin(), value.end(), value.begin(), [](unsigned char character) {
    return static_cast<char>(std::tolower(character));
  });
  return value;
}

bool isLanguageCode(const std::string& value) {
  if (value.size() < 2 || value.size() > 7) return false;
  for (const unsigned char character : value) {
    if (!(std::isalnum(character) || character == '-')) return false;
  }
  return true;
}

std::string htmlUnescape(std::string value) {
  const std::vector<std::pair<std::string, std::string>> replacements = {
      {"&quot;", "\""}, {"&#39;", "'"}, {"&apos;", "'"}, {"&lt;", "<"},
      {"&gt;", ">"},    {"&amp;", "&"},
  };
  for (const auto& [from, to] : replacements) {
    std::size_t position = 0;
    while ((position = value.find(from, position)) != std::string::npos) {
      value.replace(position, from.size(), to);
      position += to.size();
    }
  }
  return value;
}

std::string jsonString(const json& body, const char* key, const std::string& fallback = {}) {
  if (!body.is_object()) return fallback;
  const auto iterator = body.find(key);
  if (iterator == body.end() || !iterator->is_string()) return fallback;
  return iterator->get<std::string>();
}

std::string firebaseErrorCode(const json& body) {
  try {
    const std::string message = body.at("error").at("message").get<std::string>();
    if (message.find("EMAIL_EXISTS") != std::string::npos) return "email_exists";
    if (message.find("EMAIL_NOT_FOUND") != std::string::npos) return "account_not_found";
    if (message.find("INVALID_PASSWORD") != std::string::npos) return "invalid_credentials";
    if (message.find("WEAK_PASSWORD") != std::string::npos) return "weak_password";
    if (message.find("INVALID_ID_TOKEN") != std::string::npos) return "invalid_token";
    return message;
  } catch (...) {
    return "firebase_request_failed";
  }
}

std::optional<json> firebaseRequest(
    const Config& config,
    const std::string& operation,
    const json& payload,
    std::string& errorCode) {
  if (config.firebase_api_key.empty()) {
    errorCode = "firebase_not_configured";
    return std::nullopt;
  }

  httplib::SSLClient client("identitytoolkit.googleapis.com");
  client.set_connection_timeout(5, 0);
  client.set_read_timeout(15, 0);
  client.set_write_timeout(10, 0);
  const std::string path = "/v1/accounts:" + operation + "?key=" + urlEncode(config.firebase_api_key);
  const auto response = client.Post(path.c_str(), payload.dump(), "application/json");
  if (!response) {
    errorCode = "firebase_unreachable";
    return std::nullopt;
  }

  try {
    const auto parsed = json::parse(response->body);
    if (response->status < 200 || response->status >= 300) {
      errorCode = firebaseErrorCode(parsed);
      return std::nullopt;
    }
    return parsed;
  } catch (...) {
    errorCode = "firebase_invalid_response";
    return std::nullopt;
  }
}

json publicUser(const json& firebaseUser, const std::string& provider = "firebase") {
  return {
      {"uid", firebaseUser.value("localId", "")},
      {"email", firebaseUser.value("email", "")},
      {"displayName", firebaseUser.value("displayName", "")},
      {"createdAt", ""},
      {"grade", "grade_10_12"},
      {"provider", provider},
  };
}

std::optional<std::string> bearerToken(const httplib::Request& request) {
  const auto header = request.get_header_value("Authorization");
  const std::string prefix = "Bearer ";
  if (header.rfind(prefix, 0) != 0 || header.size() <= prefix.size()) return std::nullopt;
  return header.substr(prefix.size());
}

std::optional<json> verifyToken(const Config& config, const std::string& token, std::string& errorCode) {
  return firebaseRequest(config, "lookup", {{"idToken", token}}, errorCode);
}

// Store each language's learning state in its own Firestore document.
// The document owner comes from Firebase's account lookup.
void languageProgress(const Config& config, const httplib::Request& request,
                      httplib::Response& response, bool write) {
  const auto token = bearerToken(request);
  if (!token || config.firebase_project_id.empty()) {
    jsonResponse(response, 401, {{"error", "missing_session_or_project"}});
    return;
  }
  std::string error;
  const auto account = verifyToken(config, *token, error);
  if (!account || !account->contains("users") || account->at("users").empty()) {
    jsonResponse(response, 401, {{"error", "invalid_token"}});
    return;
  }
  const auto uid = account->at("users").at(0).value("localId", "");
  const auto language = request.matches[1].str();
  if (uid.empty() || language.size() != 2 ||
      language.find_first_not_of("abcdefghijklmnopqrstuvwxyz") != std::string::npos) {
    jsonResponse(response, 400, {{"error", "invalid_language"}});
    return;
  }
  const auto path = "/v1/projects/" + urlEncode(config.firebase_project_id) +
      "/databases/(default)/documents/languageProgress/" + urlEncode(uid) +
      "/courses/" + language;
  httplib::SSLClient client("firestore.googleapis.com");
  client.set_connection_timeout(5, 0);
  client.set_read_timeout(15, 0);
  const httplib::Headers headers = {{"Authorization", "Bearer " + *token}};
  httplib::Result result;
  if (write) {
    const auto body = parseBody(request, response);
    if (!body) return;
    const auto serialized = body->dump();
    if (serialized.size() > 800000) {
      jsonResponse(response, 413, {{"error", "progress_too_large"}});
      return;
    }
    const json document = {{"fields", {{"payload", {{"stringValue", serialized}}}}}};
    result = client.Patch(path, headers, document.dump(), "application/json");
  } else {
    result = client.Get(path, headers);
  }
  if (!result) {
    jsonResponse(response, 503, {{"error", "progress_unavailable"}});
    return;
  }
  if (!write && result->status == 404) {
    jsonResponse(response, 200, {{"progress", nullptr}});
    return;
  }
  if (result->status < 200 || result->status >= 300) {
    jsonResponse(response, 503, {{"error", "firestore_request_failed"}});
    return;
  }
  try {
    if (write) {
      jsonResponse(response, 200, {{"ok", true}});
    } else {
      const auto document = json::parse(result->body);
      const auto payload = document.at("fields").at("payload").at("stringValue").get<std::string>();
      jsonResponse(response, 200, {{"progress", json::parse(payload)}});
    }
  } catch (...) {
    jsonResponse(response, 502, {{"error", "invalid_progress"}});
  }
}

struct AiProvider {
  std::string kind;
  std::string baseUrl;
  std::string apiKey;
  std::string model;
};

AiProvider normalizeProvider(std::string kind, std::string baseUrl, std::string apiKey, std::string model) {
  // Accept the common console URLs people paste from provider dashboards and
  // normalize them to actual inference endpoints at runtime.
  const bool gemini =
      kind == "gemini" || baseUrl.find("aistudio.google.com") != std::string::npos ||
      baseUrl.find("generativelanguage.googleapis.com") != std::string::npos;
  if (baseUrl.find("aistudio.google.com") != std::string::npos) {
    kind = "gemini";
    baseUrl = "https://generativelanguage.googleapis.com/v1beta";
  } else if (baseUrl.find("console.groq.com") != std::string::npos) {
    kind = "openai_compatible";
    baseUrl = "https://api.groq.com/openai/v1";
  } else if (baseUrl.find("openrouter.ai/workspaces") != std::string::npos) {
    kind = "openai_compatible";
    baseUrl = "https://openrouter.ai/api/v1";
  }
  if (gemini) {
    if (baseUrl.empty()) baseUrl = "https://generativelanguage.googleapis.com/v1beta";
    if (model.empty() || model == "Gemini 2.5 Flash" || model == "Gemini 2.5 flash" ||
        model == "gemini-2.5-flash" || model == "gemini-2.5-flash-lite") {
      model = "gemini-3.5-flash-lite";
    }
  }
  return {kind, baseUrl, apiKey, model};
}

std::vector<AiProvider> providers(const Config& config) {
  return {
      normalizeProvider(config.ai_1_kind, config.ai_1_base_url, config.ai_1_key, config.ai_1_model),
      normalizeProvider(config.ai_2_kind, config.ai_2_base_url, config.ai_2_key, config.ai_2_model),
      normalizeProvider(config.ai_3_kind, config.ai_3_base_url, config.ai_3_key, config.ai_3_model),
  };
}

std::string providerHost(std::string baseUrl, std::string& path) {
  const auto scheme = baseUrl.find("://");
  if (scheme != std::string::npos) baseUrl = baseUrl.substr(scheme + 3);
  const auto slash = baseUrl.find('/');
  if (slash == std::string::npos) {
    path = "/";
    return baseUrl;
  }
  path = baseUrl.substr(slash);
  while (path.size() > 1 && path.back() == '/') path.pop_back();
  return baseUrl.substr(0, slash);
}

struct ImageAttachment {
  std::string mimeType;
  std::string base64;
  std::string dataUrl;
};

// Validates a browser "data:image/...;base64,..." URL and extracts its payload.
std::optional<ImageAttachment> parseImageDataUrl(const std::string& dataUrl, std::string& errorCode) {
  if (dataUrl.rfind("data:", 0) != 0) {
    errorCode = "invalid_image";
    return std::nullopt;
  }
  const auto marker = dataUrl.find(";base64,");
  const auto comma = dataUrl.find(',');
  if (marker == std::string::npos || comma == std::string::npos || marker > comma) {
    errorCode = "invalid_image";
    return std::nullopt;
  }
  std::string mime = lowerAscii(dataUrl.substr(5, marker - 5));
  if (mime == "image/jpg") mime = "image/jpeg";
  if (mime != "image/jpeg" && mime != "image/png" && mime != "image/webp" && mime != "image/gif") {
    errorCode = "invalid_image";
    return std::nullopt;
  }
  const std::string base64 = dataUrl.substr(comma + 1);
  if (base64.empty()) {
    errorCode = "invalid_image";
    return std::nullopt;
  }
  if (base64.size() > 6 * 1024 * 1024) {
    errorCode = "image_too_large";
    return std::nullopt;
  }
  for (const unsigned char character : base64) {
    if (!(std::isalnum(character) || character == '+' || character == '/' || character == '=')) {
      errorCode = "invalid_image";
      return std::nullopt;
    }
  }
  return ImageAttachment{mime, base64, dataUrl};
}

std::optional<json> callGemini(
    const AiProvider& provider,
    const std::string& systemPrompt,
    const std::string& message,
    const std::string& language,
    const std::string& providerLabel,
    const ImageAttachment* image,
    std::string& errorCode) {
  if (provider.baseUrl.empty() || provider.apiKey.empty() || provider.model.empty()) {
    return std::nullopt;
  }
  std::string basePath;
  const std::string host = providerHost(provider.baseUrl, basePath);
  httplib::SSLClient client(host.c_str());
  client.set_connection_timeout(5, 0);
  client.set_read_timeout(image ? 60 : 30, 0);
  client.set_write_timeout(15, 0);
  const std::string path = basePath + "/models/" + urlEncode(provider.model) +
                           ":generateContent?key=" + urlEncode(provider.apiKey);
  std::string prompt =
      systemPrompt + "\n" + message + "\nRequested language: " + language;
  json parts = json::array({json{{"text", prompt}}});
  if (image) {
    prompt += "\nAn image is attached above. Read all visible text, equations, handwriting, "
              "diagrams and labels carefully before answering. If something is unclear, say so.";
    parts = json::array({json{{"text", prompt}}});
    parts.push_back(json{{"inline_data", {{"mime_type", image->mimeType}, {"data", image->base64}}}});
  }
  const json body = {
      {"contents", json::array({
          json{{"role", "user"}, {"parts", parts}}
      })},
      {"generationConfig", json{{"temperature", 0.35}}},
  };
  const auto response = client.Post(path.c_str(), body.dump(), "application/json");
  if (!response) {
    errorCode = "ai_unreachable";
    return std::nullopt;
  }
  if (response->status < 200 || response->status >= 300) {
    errorCode = "ai_http_" + std::to_string(response->status);
    return std::nullopt;
  }
  try {
    const auto parsed = json::parse(response->body);
    const auto content = parsed.at("candidates").at(0).at("content").at("parts").at(0).at("text").get<std::string>();
    return json{{"content", content}, {"suggestedFollowUps", json::array()}, {"isDemo", false},
                {"provider", providerLabel}};
  } catch (...) {
    errorCode = "ai_invalid_response";
    return std::nullopt;
  }
}

std::optional<json> callOpenAiCompatible(
    const AiProvider& provider,
    const std::string& systemPrompt,
    const std::string& message,
    const std::string& language,
    const std::string& providerLabel,
    const ImageAttachment* image,
    std::string& errorCode) {
  if (provider.baseUrl.empty() || provider.apiKey.empty() || provider.model.empty()) return std::nullopt;

  std::string basePath;
  const std::string host = providerHost(provider.baseUrl, basePath);
  const std::string path = basePath + "/chat/completions";

  httplib::SSLClient client(host.c_str());
  client.set_connection_timeout(5, 0);
  client.set_read_timeout(image ? 60 : 30, 0);
  client.set_write_timeout(15, 0);
  httplib::Headers headers = {
      {"Authorization", "Bearer " + provider.apiKey},
      {"Accept", "application/json"},
  };
  const std::string userText = message + "\nRequested language: " + language;
  json userContent = userText;
  if (image) {
    userContent = json::array({
        json{{"type", "text"}, {"text", userText + "\nAn image is attached. Read all visible text, equations, handwriting and diagrams carefully; if something is unclear, say so."}},
        json{{"type", "image_url"}, {"image_url", {{"url", image->dataUrl}}}},
    });
  }
  const json body = {
      {"model", provider.model},
      {"temperature", 0.35},
      {"messages", {{{"role", "system"}, {"content", systemPrompt}},
                    {{"role", "user"}, {"content", userContent}}}},
  };
  const auto response = client.Post(path.c_str(), headers, body.dump(), "application/json");
  if (!response) {
    errorCode = "ai_unreachable";
    return std::nullopt;
  }
  if (response->status < 200 || response->status >= 300) {
    errorCode = "ai_http_" + std::to_string(response->status);
    return std::nullopt;
  }
  try {
    const auto parsed = json::parse(response->body);
    const auto content = parsed.at("choices").at(0).at("message").at("content").get<std::string>();
    return json{{"content", content}, {"suggestedFollowUps", json::array()}, {"isDemo", false},
                {"provider", providerLabel}};
  } catch (...) {
    errorCode = "ai_invalid_response";
    return std::nullopt;
  }
}

std::string providerLabel(const AiProvider& provider) {
  return provider.model.empty() ? provider.kind : provider.model;
}

std::optional<json> callAiCascade(
    const Config& config,
    const std::string& systemPrompt,
    const std::string& message,
    const std::string& language,
    std::string& lastError,
    const ImageAttachment* image = nullptr) {
  lastError = "ai_not_configured";
  for (const auto& provider : providers(config)) {
    const auto label = providerLabel(provider);
    std::optional<json> result;
    if (provider.kind == "gemini") {
      result = callGemini(provider, systemPrompt, message, language, label, image, lastError);
    } else {
      result = callOpenAiCompatible(provider, systemPrompt, message, language, label, image, lastError);
    }
    if (result) return result;
  }
  return std::nullopt;
}

// Free OCR fallback (ocr.space, key required on the free plan, 25k requests/month).
std::optional<std::string> ocrSpaceExtract(
    const Config& config,
    const ImageAttachment& image,
    std::string& errorCode) {
  if (config.ocr_space_api_key.empty()) {
    errorCode = "ocr_not_configured";
    return std::nullopt;
  }
  httplib::SSLClient client("api.ocr.space");
  client.set_connection_timeout(8, 0);
  client.set_read_timeout(60, 0);
  client.set_write_timeout(20, 0);
  httplib::Headers headers = {{"apikey", config.ocr_space_api_key}};
  httplib::MultipartFormDataItems items = {
      {"base64Image", image.dataUrl, "", image.mimeType},
      {"language", "auto", "", ""},
      {"OCREngine", config.ocr_space_engine, "", ""},
      {"isOverlayRequired", "false", "", ""},
      {"scale", "true", "", ""},
      {"detectOrientation", "true", "", ""},
  };
  const auto response = client.Post("/parse/image", headers, items);
  if (!response) {
    errorCode = "ocr_unreachable";
    return std::nullopt;
  }
  if (response->status == 429) {
    errorCode = "ocr_rate_limited";
    return std::nullopt;
  }
  if (response->status < 200 || response->status >= 300) {
    errorCode = "ocr_http_" + std::to_string(response->status);
    return std::nullopt;
  }
  try {
    const auto parsed = json::parse(response->body);
    if (parsed.contains("error") && parsed.at("error").is_string()) {
      const auto message = parsed.at("error").get<std::string>();
      errorCode = message.find("Rate limit") != std::string::npos ? "ocr_rate_limited" : "ocr_failed";
      return std::nullopt;
    }
    if (parsed.value("IsErroredOnProcessing", false)) {
      errorCode = "ocr_failed";
      return std::nullopt;
    }
    std::string text;
    if (parsed.contains("ParsedResults") && parsed.at("ParsedResults").is_array()) {
      for (const auto& item : parsed.at("ParsedResults")) {
        if (item.contains("ParsedText") && item.at("ParsedText").is_string()) {
          if (!text.empty()) text += "\n";
          text += item.at("ParsedText").get<std::string>();
        }
      }
    }
    text = trim(text);
    if (text.empty()) {
      errorCode = "ocr_empty";
      return std::nullopt;
    }
    if (text.size() > 12000) text = text.substr(0, 12000);
    return text;
  } catch (...) {
    errorCode = "ocr_invalid_response";
    return std::nullopt;
  }
}

std::string upperAscii(std::string value) {
  std::transform(value.begin(), value.end(), value.begin(), [](unsigned char character) {
    return static_cast<char>(std::toupper(character));
  });
  return value;
}

bool endsWith(const std::string& value, const std::string& suffix) {
  return value.size() >= suffix.size() &&
         value.compare(value.size() - suffix.size(), suffix.size(), suffix) == 0;
}

// ---------------------------------------------------------------------------
// DeepL translation (free keys end with ":fx" and use the api-free host).
// ---------------------------------------------------------------------------
std::string deeplSourceCode(const std::string& code) {
  if (code == "en") return "EN";
  if (code == "pt") return "PT";
  if (code == "zh") return "ZH";
  if (code == "no" || code == "nb") return "NB";
  return upperAscii(code);
}

std::string deeplTargetCode(const std::string& code) {
  if (code == "en") return "EN-US";
  if (code == "pt") return "PT-PT";
  if (code == "zh") return "ZH-HANS";
  if (code == "no" || code == "nb") return "NB";
  return upperAscii(code);
}

std::optional<std::string> deeplTranslate(
    const Config& config,
    const std::string& text,
    const std::string& from,
    const std::string& to) {
  if (config.deepl_api_key.empty()) return std::nullopt;
  const bool freePlan = endsWith(config.deepl_api_key, ":fx");
  httplib::SSLClient client(freePlan ? "api-free.deepl.com" : "api.deepl.com");
  client.set_connection_timeout(5, 0);
  client.set_read_timeout(15, 0);
  client.set_write_timeout(10, 0);
  const httplib::Headers headers = {
      {"Authorization", "DeepL-Auth-Key " + config.deepl_api_key},
      {"Accept", "application/json"},
  };
  const std::string body = "text=" + urlEncode(text) +
      "&target_lang=" + urlEncode(deeplTargetCode(to)) +
      "&source_lang=" + urlEncode(deeplSourceCode(from));
  const auto result = client.Post("/v2/translate", headers, body, "application/x-www-form-urlencoded");
  if (!result || result->status < 200 || result->status >= 300) return std::nullopt;
  try {
    const auto parsed = json::parse(result->body);
    if (!parsed.contains("translations") || !parsed.at("translations").is_array() ||
        parsed.at("translations").empty()) {
      return std::nullopt;
    }
    const auto translated = trim(parsed.at("translations").at(0).value("text", ""));
    if (translated.empty()) return std::nullopt;
    return translated;
  } catch (...) {
    return std::nullopt;
  }
}

// ---------------------------------------------------------------------------
// Paiza.io code runner (public "guest" API key, no secret required).
// ---------------------------------------------------------------------------
std::optional<std::string> paizaLanguageId(const std::string& language) {
  static const std::map<std::string, std::string> mapping = {
      {"c", "c"},
      {"cpp", "cpp"},
      {"csharp", "csharp"},
      {"java", "java"},
      {"python", "python3"},
      {"perl", "perl"},
      {"haskell", "haskell"},
      {"javascript", "javascript"},
      {"typescript", "typescript"},
      {"php", "php"},
      {"ruby", "ruby"},
      {"scala", "scala"},
      {"go", "go"},
      {"rust", "rust"},
      {"kotlin", "kotlin"},
      {"swift", "swift"},
      {"cobol", "cobol"},
  };
  const auto iterator = mapping.find(language);
  if (iterator == mapping.end()) return std::nullopt;
  return iterator->second;
}

std::string wrapCSharpSource(const std::string& source) {
  if (source.find("class ") != std::string::npos || source.find("struct ") != std::string::npos ||
      source.find("Main(") != std::string::npos) {
    return source;
  }
  std::string usings;
  std::string body;
  std::istringstream stream(source);
  std::string line;
  while (std::getline(stream, line)) {
    if (!line.empty() && line.back() == '\r') line.pop_back();
    const auto cleaned = trim(line);
    if (cleaned.rfind("using ", 0) == 0 && endsWith(cleaned, ";")) {
      usings += cleaned + "\n";
    } else {
      body += line + "\n";
    }
  }
  if (usings.find("using System;") == std::string::npos) usings = "using System;\n" + usings;
  return usings + "class Program {\n  static void Main() {\n" + body + "  }\n}\n";
}

std::string wrapScalaSource(const std::string& source) {
  if (source.find("object ") != std::string::npos || source.find("class ") != std::string::npos ||
      source.find("trait ") != std::string::npos) {
    return source;
  }
  return "object Main extends App {\n" + source + "\n}\n";
}

std::string wrapCobolSource(const std::string& source) {
  const auto upper = upperAscii(source);
  if (upper.find("IDENTIFICATION DIVISION") != std::string::npos) return source;
  std::string wrapped = "       IDENTIFICATION DIVISION.\n       PROGRAM-ID. Main.\n";
  if (upper.find("PROCEDURE DIVISION") == std::string::npos) {
    wrapped += "       PROCEDURE DIVISION.\n";
  }
  std::istringstream stream(source);
  std::string line;
  while (std::getline(stream, line)) {
    if (!line.empty() && line.back() == '\r') line.pop_back();
    if (trim(line).empty()) {
      wrapped += "\n";
    } else if (line.size() >= 7 && line.compare(0, 7, "       ") == 0) {
      wrapped += line + "\n";
    } else {
      wrapped += "       " + line + "\n";
    }
  }
  return wrapped;
}

std::string preparePaizaSource(const std::string& language, const std::string& source) {
  if (language == "csharp") return wrapCSharpSource(source);
  if (language == "scala") return wrapScalaSource(source);
  if (language == "cobol") return wrapCobolSource(source);
  return source;
}

std::string paizaField(const json& object, const char* key) {
  if (!object.is_object()) return {};
  const auto iterator = object.find(key);
  if (iterator == object.end() || iterator->is_null()) return {};
  if (iterator->is_string()) return iterator->get<std::string>();
  if (iterator->is_number_integer()) return std::to_string(iterator->get<long long>());
  if (iterator->is_number()) return iterator->dump();
  if (iterator->is_boolean()) return *iterator ? "true" : "false";
  return iterator->dump();
}

}  // namespace

int main() {
  loadDotEnv(".env");
  loadDotEnv("backend/.env");
  const Config config = readConfig();
  httplib::Server server;
  server.set_payload_max_length(8 * 1024 * 1024);

  server.set_pre_routing_handler([&config](const httplib::Request&, httplib::Response& response) {
    response.set_header("Access-Control-Allow-Origin", config.allowed_origin.c_str());
    response.set_header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    response.set_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    response.set_header("Vary", "Origin");
    return httplib::Server::HandlerResponse::Unhandled;
  });

  server.Options(R"(/.*)", [](const httplib::Request&, httplib::Response& response) {
    response.status = 204;
  });

  server.Get("/health", [](const httplib::Request&, httplib::Response& response) {
    jsonResponse(response, 200, {{"ok", true}, {"service", "mitq-backend"}});
  });

  server.Get("/api/languages/progress", [&config](const httplib::Request& request, httplib::Response& response) {
    const auto token = bearerToken(request);
    if (!token || config.firebase_project_id.empty()) {
      jsonResponse(response, 401, {{"error", "missing_session_or_project"}});
      return;
    }
    std::string error;
    const auto account = verifyToken(config, *token, error);
    if (!account || !account->contains("users") || account->at("users").empty()) {
      jsonResponse(response, 401, {{"error", "invalid_token"}});
      return;
    }
    const auto uid = account->at("users").at(0).value("localId", "");
    if (uid.empty()) {
      jsonResponse(response, 401, {{"error", "invalid_token"}});
      return;
    }
    const auto path = "/v1/projects/" + urlEncode(config.firebase_project_id) +
        "/databases/(default)/documents/languageProgress/" + urlEncode(uid) +
        "/courses?pageSize=100&mask.fieldPaths=payload";
    httplib::SSLClient client("firestore.googleapis.com");
    client.set_connection_timeout(5, 0);
    client.set_read_timeout(15, 0);
    const httplib::Headers headers = {{"Authorization", "Bearer " + *token}};
    const auto result = client.Get(path, headers);
    if (!result) {
      jsonResponse(response, 503, {{"error", "progress_unavailable"}});
      return;
    }
    if (result->status == 404) {
      jsonResponse(response, 200, {{"courses", json::object()}});
      return;
    }
    if (result->status < 200 || result->status >= 300) {
      jsonResponse(response, 503, {{"error", "firestore_request_failed"}});
      return;
    }
    try {
      const auto document = json::parse(result->body);
      json courses = json::object();
      if (document.contains("documents") && document.at("documents").is_array()) {
        for (const auto& item : document.at("documents")) {
          try {
            const auto name = item.at("name").get<std::string>();
            const auto slash = name.find_last_of('/');
            if (slash == std::string::npos || slash + 1 >= name.size()) continue;
            const auto language = name.substr(slash + 1);
            if (!isLanguageCode(language)) continue;
            const auto payload = item.at("fields").at("payload").at("stringValue").get<std::string>();
            courses[language] = json::parse(payload);
          } catch (...) {
            // Skip malformed documents so one bad row never blocks the rest.
          }
        }
      }
      jsonResponse(response, 200, {{"courses", courses}});
    } catch (...) {
      jsonResponse(response, 502, {{"error", "invalid_progress"}});
    }
  });

  server.Get(R"(/api/languages/progress/([a-z]{2}))", [&config](const httplib::Request& request, httplib::Response& response) {
    languageProgress(config, request, response, false);
  });
  server.Post(R"(/api/languages/progress/([a-z]{2}))", [&config](const httplib::Request& request, httplib::Response& response) {
    languageProgress(config, request, response, true);
  });

  // Machine translation proxy: DeepL when configured, MyMemory keyless fallback.
  server.Get("/api/languages/translate", [&config](const httplib::Request& request, httplib::Response& response) {
    const auto query = request.has_param("q") ? request.get_param_value("q") : "";
    std::string from = request.has_param("from") ? request.get_param_value("from") : "";
    std::string to = request.has_param("to") ? request.get_param_value("to") : "";
    from = lowerAscii(from);
    to = lowerAscii(to);
    if (query.empty() || query.size() > 200 || !isLanguageCode(from) || !isLanguageCode(to)) {
      jsonResponse(response, 400, {{"error", "invalid_request"}});
      return;
    }
    if (from == to) {
      jsonResponse(response, 200, {{"translation", query}, {"match", 1}, {"source", "mymemory"}});
      return;
    }
    if (const auto deepl = deeplTranslate(config, query, from, to)) {
      jsonResponse(response, 200, {{"translation", *deepl}, {"match", 1}, {"source", "deepl"}});
      return;
    }
    std::string path = "/get?q=" + urlEncode(query) + "&langpair=" + urlEncode(from + "|" + to);
    if (!config.mymemory_email.empty()) {
      path += "&de=" + urlEncode(config.mymemory_email);
    }
    httplib::SSLClient client("api.mymemory.translated.net");
    client.set_connection_timeout(5, 0);
    client.set_read_timeout(15, 0);
    const auto result = client.Get(path.c_str());
    if (!result) {
      jsonResponse(response, 503, {{"error", "translate_unavailable"}});
      return;
    }
    if (result->status == 429) {
      jsonResponse(response, 429, {{"error", "rate_limited"}});
      return;
    }
    if (result->status < 200 || result->status >= 300) {
      jsonResponse(response, 502, {{"error", "translate_failed"}});
      return;
    }
    try {
      const auto parsed = json::parse(result->body);
      int upstreamStatus = 502;
      if (parsed.contains("responseStatus")) {
        const auto& status = parsed.at("responseStatus");
        if (status.is_number()) {
          upstreamStatus = status.get<int>();
        } else if (status.is_string()) {
          try {
            upstreamStatus = std::stoi(status.get<std::string>());
          } catch (...) {
          }
        }
      }
      std::string translated;
      double match = 0;
      if (parsed.contains("responseData") && parsed.at("responseData").is_object()) {
        translated = jsonString(parsed.at("responseData"), "translatedText");
        const auto& matchValue = parsed.at("responseData").contains("match")
                                     ? parsed.at("responseData").at("match")
                                     : json();
        if (matchValue.is_number()) {
          match = matchValue.get<double>();
        } else if (matchValue.is_string()) {
          try {
            match = std::stod(matchValue.get<std::string>());
          } catch (...) {
          }
        }
      }
      translated = htmlUnescape(trim(translated));
      if (upstreamStatus == 429 || translated.rfind("MYMEMORY WARNING", 0) == 0) {
        jsonResponse(response, 429, {{"error", "rate_limited"}});
        return;
      }
      if (upstreamStatus != 200 || translated.empty()) {
        jsonResponse(response, 502, {{"error", "translate_failed"}});
        return;
      }
      jsonResponse(response, 200, {{"translation", translated}, {"match", match}, {"source", "mymemory"}});
    } catch (...) {
      jsonResponse(response, 502, {{"error", "translate_invalid_response"}});
    }
  });

  // Free English dictionary proxy (dictionaryapi.dev, no key required).
  server.Get(R"(/api/languages/dictionary/en/([A-Za-z'-]{1,40}))", [](const httplib::Request& request, httplib::Response& response) {
    const auto rawWord = request.matches[1].str();
    if (rawWord.empty() || !std::isalpha(static_cast<unsigned char>(rawWord.front()))) {
      jsonResponse(response, 400, {{"error", "invalid_word"}});
      return;
    }
    const auto word = lowerAscii(rawWord);
    httplib::SSLClient client("api.dictionaryapi.dev");
    client.set_connection_timeout(5, 0);
    client.set_read_timeout(15, 0);
    const httplib::Headers headers = {
        {"Accept", "application/json"},
        {"User-Agent", "MitqAI/1.0"},
    };
    const std::string path = "/api/v2/entries/en/" + urlEncode(word);
    const auto result = client.Get(path, headers);
    if (!result) {
      jsonResponse(response, 503, {{"error", "dictionary_unavailable"}});
      return;
    }
    if (result->status == 404) {
      jsonResponse(response, 404, {{"error", "not_found"}});
      return;
    }
    if (result->status == 429) {
      jsonResponse(response, 429, {{"error", "rate_limited"}});
      return;
    }
    if (result->status < 200 || result->status >= 300) {
      jsonResponse(response, 502, {{"error", "dictionary_failed"}});
      return;
    }
    try {
      const auto parsed = json::parse(result->body);
      if (!parsed.is_array() || parsed.empty()) {
        jsonResponse(response, 404, {{"error", "not_found"}});
        return;
      }
      const auto& first = parsed.at(0);
      json entry = {
          {"word", jsonString(first, "word", word)},
          {"phonetic", jsonString(first, "phonetic")},
          {"meanings", json::array()},
          {"source", "free-dictionary"},
      };
      if (first.contains("phonetics") && first.at("phonetics").is_array()) {
        for (const auto& phoneticItem : first.at("phonetics")) {
          if (!phoneticItem.is_object()) continue;
          if (entry.at("phonetic").get<std::string>().empty()) {
            const auto text = jsonString(phoneticItem, "text");
            if (!text.empty()) entry["phonetic"] = text;
          }
          if (!entry.contains("audio")) {
            const auto audio = jsonString(phoneticItem, "audio");
            if (!audio.empty()) entry["audio"] = audio;
          }
        }
      }
      if (first.contains("meanings") && first.at("meanings").is_array()) {
        for (const auto& meaning : first.at("meanings")) {
          if (!meaning.is_object()) continue;
          if (entry.at("meanings").size() >= 4) break;
          json definitions = json::array();
          if (meaning.contains("definitions") && meaning.at("definitions").is_array()) {
            for (const auto& definition : meaning.at("definitions")) {
              if (!definition.is_object() || definitions.size() >= 3) continue;
              const auto text = jsonString(definition, "definition");
              if (text.empty()) continue;
              json normalized = {{"definition", text}};
              const auto example = jsonString(definition, "example");
              if (!example.empty()) normalized["example"] = example;
              definitions.push_back(normalized);
            }
          }
          if (definitions.empty()) continue;
          entry["meanings"].push_back({
              {"partOfSpeech", jsonString(meaning, "partOfSpeech", "—")},
              {"definitions", definitions},
          });
        }
      }
      if (entry.at("meanings").empty()) {
        jsonResponse(response, 404, {{"error", "not_found"}});
        return;
      }
      jsonResponse(response, 200, {{"entry", entry}});
    } catch (...) {
      jsonResponse(response, 502, {{"error", "dictionary_invalid_response"}});
    }
  });

  server.Post("/api/auth/register", [&config](const httplib::Request& request, httplib::Response& response) {
    const auto body = parseBody(request, response);
    if (!body) return;
    const std::string email = body->value("email", "");
    const std::string password = body->value("password", "");
    const std::string displayName = body->value("displayName", "");
    if (email.empty() || password.size() < 6 || displayName.empty()) {
      jsonResponse(response, 400, {{"error", "invalid_registration"}});
      return;
    }
    std::string errorCode;
    const auto firebase = firebaseRequest(
        config,
        "signUp",
        {{"email", email}, {"password", password}, {"returnSecureToken", true}, {"displayName", displayName}},
        errorCode);
    if (!firebase) {
      jsonResponse(response, 400, {{"error", errorCode}});
      return;
    }
    auto user = publicUser(*firebase);
    user["displayName"] = displayName;
    user["grade"] = body->value("grade", "grade_10_12");
    jsonResponse(response, 201, {{"user", user}, {"idToken", firebase->value("idToken", "")},
                                 {"refreshToken", firebase->value("refreshToken", "")},
                                 {"expiresIn", firebase->value("expiresIn", "3600")}});
  });

  server.Post("/api/auth/login", [&config](const httplib::Request& request, httplib::Response& response) {
    const auto body = parseBody(request, response);
    if (!body) return;
    std::string errorCode;
    const auto firebase = firebaseRequest(
        config,
        "signInWithPassword",
        {{"email", body->value("email", "")}, {"password", body->value("password", "")},
         {"returnSecureToken", true}},
        errorCode);
    if (!firebase) {
      jsonResponse(response, 401, {{"error", errorCode}});
      return;
    }
    jsonResponse(response, 200, {{"user", publicUser(*firebase)},
                                 {"idToken", firebase->value("idToken", "")},
                                 {"refreshToken", firebase->value("refreshToken", "")},
                                 {"expiresIn", firebase->value("expiresIn", "3600")}});
  });

  server.Get("/api/auth/me", [&config](const httplib::Request& request, httplib::Response& response) {
    const auto token = bearerToken(request);
    if (!token) {
      jsonResponse(response, 401, {{"error", "missing_token"}});
      return;
    }
    std::string errorCode;
    const auto firebase = verifyToken(config, *token, errorCode);
    if (!firebase || !firebase->contains("users") || firebase->at("users").empty()) {
      jsonResponse(response, 401, {{"error", errorCode.empty() ? "invalid_token" : errorCode}});
      return;
    }
    jsonResponse(response, 200, {{"user", publicUser(firebase->at("users").at(0))}});
  });

  server.Post("/api/ai/chat", [&config](const httplib::Request& request, httplib::Response& response) {
    const auto token = bearerToken(request);
    if (!token) {
      jsonResponse(response, 401, {{"error", "missing_token"}});
      return;
    }
    std::string authError;
    if (!verifyToken(config, *token, authError)) {
      jsonResponse(response, 401, {{"error", "invalid_token"}});
      return;
    }
    const auto body = parseBody(request, response);
    if (!body) return;
    std::string message = trim(jsonString(*body, "message"));
    const std::string language = jsonString(*body, "language", "en");
    const std::string attachmentDataUrl = jsonString(*body, "attachmentDataUrl");

    std::optional<ImageAttachment> image;
    if (!attachmentDataUrl.empty()) {
      std::string imageError;
      image = parseImageDataUrl(attachmentDataUrl, imageError);
      if (!image) {
        jsonResponse(response, imageError == "image_too_large" ? 413 : 400, {{"error", imageError}});
        return;
      }
    }
    if (message.size() > 12000) {
      jsonResponse(response, 400, {{"error", "invalid_message"}});
      return;
    }
    if (message.empty()) {
      if (!image) {
        jsonResponse(response, 400, {{"error", "invalid_message"}});
        return;
      }
      message = "Analyze the attached image and help me solve the task shown.";
    }

    const std::string systemPrompt =
        "You are Mitq AI, a precise educational assistant for school students. Answer in the requested language. "
        "If an image is attached, first read all visible text, equations, handwriting, diagrams and labels carefully, "
        "then solve the task step by step and explain your reasoning clearly. "
        "If part of the image is blurry or unreadable, say briefly what is unclear and ask for a clearer photo instead of guessing.";

    std::string lastError = "ai_not_configured";
    std::optional<json> result;
    bool ocrUsed = false;
    if (image) {
      // 1) Prefer a vision-capable AI provider (Gemini, or an OpenAI-compatible vision model).
      result = callAiCascade(config, systemPrompt, message, language, lastError, &(*image));
    } else {
      result = callAiCascade(config, systemPrompt, message, language, lastError);
    }
    if (!result && image) {
      // 2) Fallback: extract text with OCR.space and let any text model solve it.
      std::string ocrError;
      const auto ocrText = ocrSpaceExtract(config, *image, ocrError);
      if (ocrText) {
        const std::string ocrMessage =
            "The student attached a photo. The vision model could not process it directly, so the text below was "
            "extracted from the image by OCR. Use it to understand and solve the task.\n"
            "--- OCR TEXT START ---\n" + *ocrText + "\n--- OCR TEXT END ---\n" + message;
        result = callAiCascade(config, systemPrompt, ocrMessage, language, lastError);
        if (result) ocrUsed = true;
      } else {
        lastError = ocrError == "ocr_not_configured" ? "image_analysis_unavailable" : ocrError;
      }
    }
    if (result) {
      (*result)["ocrUsed"] = ocrUsed;
      jsonResponse(response, 200, *result);
      return;
    }
    const int status = (image && lastError == "image_analysis_unavailable") ? 503 : 502;
    jsonResponse(response, status, {{"error", lastError.empty() ? "ai_request_failed" : lastError}});
  });

  // Authenticated AI language tutor built on the same server-side provider cascade.
  server.Post("/api/languages/tutor", [&config](const httplib::Request& request, httplib::Response& response) {
    const auto token = bearerToken(request);
    if (!token) {
      jsonResponse(response, 401, {{"error", "missing_token"}});
      return;
    }
    std::string authError;
    if (!verifyToken(config, *token, authError)) {
      jsonResponse(response, 401, {{"error", "invalid_token"}});
      return;
    }
    const auto body = parseBody(request, response);
    if (!body) return;
    if (!body->is_object()) {
      jsonResponse(response, 400, {{"error", "invalid_json"}});
      return;
    }
    const std::string learningLanguage = lowerAscii(jsonString(*body, "learningLanguage", "en"));
    const std::string learningName = jsonString(*body, "learningName", learningLanguage).substr(0, 60);
    std::string uiLanguage = lowerAscii(jsonString(*body, "uiLanguage", "en"));
    if (uiLanguage != "hy" && uiLanguage != "ru" && uiLanguage != "en") uiLanguage = "en";
    const std::string mode = jsonString(*body, "mode", "explain");
    const std::string message = jsonString(*body, "message");
    if (!isLanguageCode(learningLanguage) || message.empty() || message.size() > 4000) {
      jsonResponse(response, 400, {{"error", "invalid_request"}});
      return;
    }

    const std::string uiName = uiLanguage == "hy" ? "Armenian" : uiLanguage == "ru" ? "Russian" : "English";
    std::string modeInstruction =
        "Explain the requested word, phrase or grammar point with two or three clear examples in the target language and their translations.";
    if (mode == "roleplay") {
      modeInstruction =
          "Role-play the requested everyday scenario in the target language. Keep each turn short, stay in character, and add a brief translation or hint in parentheses when the learner might need help.";
    } else if (mode == "quiz") {
      modeInstruction =
          "Quiz the learner with short A1-level questions in the target language. Ask one or two questions at a time and wait for the learner's answer before correcting.";
    } else if (mode == "feedback") {
      modeInstruction =
          "Correct the learner's sentence: show the corrected version, explain the key mistake briefly, and give one practical tip.";
    }

    std::string systemPrompt =
        "You are Mitq, a warm, encouraging language-tutor mascot for school students. "
        "You are teaching " + learningName + " (" + learningLanguage + ") to an absolute beginner at CEFR A1. "
        "Always write your reply in " + uiName + " (" + uiLanguage + "), except target-language words and example sentences, which must be in " + learningName + ". "
        "Keep replies focused and friendly (under 180 words unless the student asks for more detail). "
        "Use short paragraphs or bullet points. When you introduce a word in a script the learner may not read, add a latin transliteration or pronunciation hint. "
        + modeInstruction + " ";
    const auto focusWord = jsonString(*body, "word");
    if (!focusWord.empty()) {
      systemPrompt += "Focus word or phrase from the lesson: " + focusWord.substr(0, 80) + ". ";
    }
    if (body->contains("recentWords") && body->at("recentWords").is_array()) {
      std::string joined;
      int count = 0;
      for (const auto& item : body->at("recentWords")) {
        if (!item.is_string() || count >= 12) continue;
        const auto word = item.get<std::string>().substr(0, 48);
        if (word.empty()) continue;
        if (!joined.empty()) joined += ", ";
        joined += word;
        ++count;
      }
      if (!joined.empty()) {
        systemPrompt += "Vocabulary the learner has recently studied (reuse when natural): " + joined + ". ";
      }
    }
    systemPrompt +=
        "At the very end, on a new line, add up to three short suggested follow-up prompts for the learner written in " +
        uiName + ", separated by ' | ', in exactly this format:\nSUGGESTIONS: first prompt | second prompt | third prompt";

    std::string lastError;
    auto result = callAiCascade(config, systemPrompt, message, uiLanguage, lastError);
    if (!result) {
      jsonResponse(response, 503, {{"error", lastError}});
      return;
    }
    try {
      std::string content = result->value("content", "");
      json suggestions = json::array();
      const auto marker = content.find("SUGGESTIONS:");
      if (marker != std::string::npos) {
        const auto suggestionsBlock = content.substr(marker + std::string("SUGGESTIONS:").size());
        content = trim(content.substr(0, marker));
        std::stringstream stream(suggestionsBlock);
        std::string item;
        while (std::getline(stream, item, '|')) {
          auto suggestion = trim(item);
          if (suggestion.size() > 140) suggestion = suggestion.substr(0, 140);
          if (!suggestion.empty() && suggestions.size() < 3) suggestions.push_back(suggestion);
        }
      }
      content = trim(content);
      if (content.empty()) {
        jsonResponse(response, 502, {{"error", "ai_invalid_response"}});
        return;
      }
      (*result)["content"] = content;
      (*result)["suggestedFollowUps"] = suggestions;
      (*result)["isDemo"] = false;
      jsonResponse(response, 200, *result);
    } catch (...) {
      jsonResponse(response, 502, {{"error", "ai_invalid_response"}});
    }
  });

  // Authenticated Wolfram|Alpha short-answer proxy (AppID stays server-side).
  server.Post("/api/tools/wolfram", [&config](const httplib::Request& request, httplib::Response& response) {
    const auto token = bearerToken(request);
    if (!token) {
      jsonResponse(response, 401, {{"error", "missing_token"}});
      return;
    }
    std::string authError;
    if (!verifyToken(config, *token, authError)) {
      jsonResponse(response, 401, {{"error", "invalid_token"}});
      return;
    }
    const auto body = parseBody(request, response);
    if (!body) return;
    const auto query = trim(jsonString(*body, "query"));
    if (query.empty() || query.size() > 500) {
      jsonResponse(response, 400, {{"error", "invalid_query"}});
      return;
    }
    for (const unsigned char character : query) {
      if (character < 0x20 && character != '\n' && character != '\t' && character != '\r') {
        jsonResponse(response, 400, {{"error", "invalid_query"}});
        return;
      }
    }
    if (config.wolfram_app_id.empty()) {
      jsonResponse(response, 503, {{"error", "wolfram_not_configured"}});
      return;
    }
    const std::string path = "/v1/result?i=" + urlEncode(query) +
        "&appid=" + urlEncode(config.wolfram_app_id) + "&units=metric";
    httplib::SSLClient client("api.wolframalpha.com");
    client.set_connection_timeout(6, 0);
    client.set_read_timeout(25, 0);
    const auto result = client.Get(path.c_str());
    if (!result) {
      jsonResponse(response, 503, {{"error", "wolfram_unavailable"}});
      return;
    }
    if (result->status == 501) {
      jsonResponse(response, 422, {{"error", "wolfram_no_result"}});
      return;
    }
    if (result->status == 429) {
      jsonResponse(response, 429, {{"error", "rate_limited"}});
      return;
    }
    if (result->status == 401 || result->status == 403) {
      jsonResponse(response, 502, {{"error", "wolfram_auth_failed"}});
      return;
    }
    if (result->status < 200 || result->status >= 300) {
      jsonResponse(response, 502, {{"error", "wolfram_failed"}});
      return;
    }
    const auto answer = trim(result->body);
    if (answer.empty()) {
      jsonResponse(response, 422, {{"error", "wolfram_no_result"}});
      return;
    }
    jsonResponse(response, 200, {{"answer", answer}, {"query", query}, {"provider", "wolfram_alpha"}});
  });

  // Authenticated real code execution proxy backed by the keyless Paiza.io runner.
  server.Post("/api/code/run", [&config](const httplib::Request& request, httplib::Response& response) {
    const auto token = bearerToken(request);
    if (!token) {
      jsonResponse(response, 401, {{"error", "missing_token"}});
      return;
    }
    std::string authError;
    if (!verifyToken(config, *token, authError)) {
      jsonResponse(response, 401, {{"error", "invalid_token"}});
      return;
    }
    const auto body = parseBody(request, response);
    if (!body) return;
    const std::string language = lowerAscii(trim(jsonString(*body, "language")));
    const std::string sourceCode = jsonString(*body, "sourceCode");
    const std::string standardInput = jsonString(*body, "stdin");
    if (language.empty() || language.size() > 32 || trim(sourceCode).empty()) {
      jsonResponse(response, 400, {{"error", "invalid_code"}});
      return;
    }
    if (sourceCode.size() > 24000) {
      jsonResponse(response, 413, {{"error", "code_too_large"}});
      return;
    }
    if (standardInput.size() > 4096) {
      jsonResponse(response, 413, {{"error", "input_too_large"}});
      return;
    }
    const auto paizaLanguage = paizaLanguageId(language);
    if (!paizaLanguage) {
      jsonResponse(response, 200, {{"supported", false}, {"provider", "paiza"}, {"language", language}});
      return;
    }

    json payload = {
        {"api_key", "guest"},
        {"language", *paizaLanguage},
        {"source_code", preparePaizaSource(language, sourceCode)},
    };
    if (!standardInput.empty()) payload["input"] = standardInput;

    httplib::SSLClient createClient("api.paiza.io");
    createClient.set_connection_timeout(6, 0);
    createClient.set_read_timeout(15, 0);
    createClient.set_write_timeout(10, 0);
    const auto created = createClient.Post("/runners/create", payload.dump(), "application/json");
    if (!created) {
      jsonResponse(response, 503, {{"error", "runner_unavailable"}});
      return;
    }
    if (created->status == 429) {
      jsonResponse(response, 429, {{"error", "rate_limited"}});
      return;
    }
    if (created->status < 200 || created->status >= 300) {
      jsonResponse(response, 502, {{"error", "runner_failed"}});
      return;
    }
    std::string runnerId;
    try {
      runnerId = paizaField(json::parse(created->body), "id");
    } catch (...) {
      jsonResponse(response, 502, {{"error", "runner_invalid_response"}});
      return;
    }
    if (runnerId.empty()) {
      jsonResponse(response, 502, {{"error", "runner_invalid_response"}});
      return;
    }

    const std::string urlEncodedId = urlEncode(runnerId);
    bool completed = false;
    int consecutiveNetworkFailures = 0;
    for (int attempt = 0; attempt < 40; ++attempt) {
      std::this_thread::sleep_for(std::chrono::milliseconds(500));
      httplib::SSLClient statusClient("api.paiza.io");
      statusClient.set_connection_timeout(5, 0);
      statusClient.set_read_timeout(10, 0);
      const auto status = statusClient.Get(("/runners/get_status?id=" + urlEncodedId + "&api_key=guest").c_str());
      if (!status || status->status < 200 || status->status >= 300) {
        if (++consecutiveNetworkFailures >= 3) break;
        continue;
      }
      consecutiveNetworkFailures = 0;
      try {
        const auto parsed = json::parse(status->body);
        const auto state = paizaField(parsed, "status");
        if (state == "completed") {
          completed = true;
          break;
        }
      } catch (...) {
        // Keep polling through a transient malformed status response.
      }
    }
    if (!completed) {
      jsonResponse(response, 504, {{"error", "runner_timeout"}});
      return;
    }

    httplib::SSLClient detailsClient("api.paiza.io");
    detailsClient.set_connection_timeout(6, 0);
    detailsClient.set_read_timeout(15, 0);
    const auto details = detailsClient.Get(("/runners/get_details?id=" + urlEncodedId + "&api_key=guest").c_str());
    if (!details) {
      jsonResponse(response, 503, {{"error", "runner_unavailable"}});
      return;
    }
    if (details->status < 200 || details->status >= 300) {
      jsonResponse(response, 502, {{"error", "runner_failed"}});
      return;
    }
    try {
      const auto parsed = json::parse(details->body);
      jsonResponse(response, 200, {
          {"supported", true},
          {"provider", "paiza"},
          {"language", language},
          {"stdout", paizaField(parsed, "stdout")},
          {"stderr", paizaField(parsed, "stderr")},
          {"buildStdout", paizaField(parsed, "build_stdout")},
          {"buildStderr", paizaField(parsed, "build_stderr")},
          {"exitCode", paizaField(parsed, "exit_code")},
          {"buildExitCode", paizaField(parsed, "build_exit_code")},
          {"buildResult", paizaField(parsed, "build_result")},
          {"result", paizaField(parsed, "result")},
          {"time", paizaField(parsed, "time")},
          {"memory", paizaField(parsed, "memory")},
      });
    } catch (...) {
      jsonResponse(response, 502, {{"error", "runner_invalid_response"}});
    }
  });

  std::cout << "Mitq backend listening on http://0.0.0.0:" << config.port << std::endl;
  if (!server.listen("0.0.0.0", config.port)) {
    std::cerr << "Could not bind port " << config.port << std::endl;
    return 1;
  }
  return 0;
}


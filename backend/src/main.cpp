#include <cstdlib>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <map>
#include <mutex>
#include <optional>
#include <sstream>
#include <string>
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

struct AiProvider {
  std::string kind;
  std::string baseUrl;
  std::string apiKey;
  std::string model;
};

AiProvider normalizeProvider(std::string kind, std::string baseUrl, std::string apiKey, std::string model) {
  // Accept the common console URLs people paste from provider dashboards and
  // normalize them to actual inference endpoints at runtime.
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
  if (model == "Gemini 2.5 Flash" || model == "Gemini 2.5 flash") {
    model = "gemini-2.5-flash";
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

std::optional<json> callGemini(
    const AiProvider& provider,
    const std::string& message,
    const std::string& language,
    std::string& errorCode) {
  if (provider.baseUrl.empty() || provider.apiKey.empty() || provider.model.empty()) {
    return std::nullopt;
  }
  std::string basePath;
  const std::string host = providerHost(provider.baseUrl, basePath);
  httplib::SSLClient client(host.c_str());
  client.set_connection_timeout(5, 0);
  client.set_read_timeout(30, 0);
  client.set_write_timeout(10, 0);
  const std::string path = basePath + "/models/" + urlEncode(provider.model) +
                           ":generateContent?key=" + urlEncode(provider.apiKey);
  const std::string prompt =
      "You are Mitq AI, a precise educational assistant. Answer in the requested language.\n" +
      message + "\nRequested language: " + language;
  const json body = {
      {"contents", json::array({
          json{{"role", "user"}, {"parts", json::array({json{{"text", prompt}}})}}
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
    return json{{"content", content}, {"suggestedFollowUps", json::array()}, {"isDemo", false}};
  } catch (...) {
    errorCode = "ai_invalid_response";
    return std::nullopt;
  }
}

std::optional<json> callOpenAiCompatible(
    const AiProvider& provider,
    const std::string& message,
    const std::string& language,
    std::string& errorCode) {
  if (provider.baseUrl.empty() || provider.apiKey.empty() || provider.model.empty()) return std::nullopt;

  std::string basePath;
  const std::string host = providerHost(provider.baseUrl, basePath);
  const std::string path = basePath + "/chat/completions";

  httplib::SSLClient client(host.c_str());
  client.set_connection_timeout(5, 0);
  client.set_read_timeout(30, 0);
  client.set_write_timeout(10, 0);
  httplib::Headers headers = {
      {"Authorization", "Bearer " + provider.apiKey},
      {"Accept", "application/json"},
  };
  const json body = {
      {"model", provider.model},
      {"temperature", 0.35},
      {"messages", {{{"role", "system"}, {"content", "You are Mitq AI, a precise educational assistant. Answer in the requested language."}},
                    {{"role", "user"}, {"content", message + "\nRequested language: " + language}}}},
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
    return json{{"content", content}, {"suggestedFollowUps", json::array()}, {"isDemo", false}};
  } catch (...) {
    errorCode = "ai_invalid_response";
    return std::nullopt;
  }
}

}  // namespace

int main() {
  loadDotEnv(".env");
  loadDotEnv("backend/.env");
  const Config config = readConfig();
  httplib::Server server;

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
    const std::string message = body->value("message", "");
    const std::string language = body->value("language", "en");
    if (message.empty() || message.size() > 12000) {
      jsonResponse(response, 400, {{"error", "invalid_message"}});
      return;
    }
    std::string lastError = "ai_not_configured";
    for (const auto& provider : providers(config)) {
      std::optional<json> result;
      if (provider.kind == "gemini") {
        result = callGemini(provider, message, language, lastError);
      } else {
        result = callOpenAiCompatible(provider, message, language, lastError);
      }
      if (result) {
        jsonResponse(response, 200, *result);
        return;
      }
    }
    jsonResponse(response, 503, {{"error", lastError}});
  });

  std::cout << "Mitq backend listening on http://0.0.0.0:" << config.port << std::endl;
  if (!server.listen("0.0.0.0", config.port)) {
    std::cerr << "Could not bind port " << config.port << std::endl;
    return 1;
  }
  return 0;
}


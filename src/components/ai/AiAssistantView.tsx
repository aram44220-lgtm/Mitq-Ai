import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  History,
  ImagePlus,
  MessageSquarePlus,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { APP_ASSETS } from '../../constants/assets';
import type { Translations } from '../../constants/i18n';
import { generateAiReply, isRemoteAiEnabled } from '../../services/aiApi';
import type { ChatMessage, PersistedState } from '../../types/app';
import { SafeImage } from '../common/SafeImage';

interface AiAssistantViewProps {
  state: PersistedState;
  t: Translations;
  initialPrompt?: string;
  onCreateSession: (greeting: string, title?: string) => string;
  onSelectSession: (id: string) => void;
  onAppendMessage: (sessionId: string, msg: ChatMessage) => void;
  onDeleteSession: (sessionId: string) => void;
}

const MAX_IMAGE_DIMENSION = 1280;
const MAX_IMAGE_DATA_URL_LENGTH = 1_200_000;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(reader.error ?? new Error('read_failed'));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image_load_failed'));
    img.src = src;
  });
}

/**
 * Downscales a selected photo to a compact JPEG so it fits the backend limit
 * and the free OCR tier (1 MB) while staying sharp enough for handwriting.
 */
async function prepareAttachment(file: File): Promise<{ name: string; dataUrl: string }> {
  if (!file.type.startsWith('image/')) {
    return { name: file.name, dataUrl: '' };
  }
  const raw = await readFileAsDataUrl(file);
  try {
    const img = await loadImageElement(raw);
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    if (!width || !height) return { name: file.name, dataUrl: raw };
    let scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(width, height));
    let quality = 0.84;
    let dataUrl = '';
    for (let attempt = 0; attempt < 4; attempt += 1) {
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) break;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      dataUrl = canvas.toDataURL('image/jpeg', quality);
      if (dataUrl.length <= MAX_IMAGE_DATA_URL_LENGTH) break;
      scale *= 0.78;
      quality = Math.max(0.58, quality - 0.08);
    }
    if (dataUrl) {
      return { name: `${file.name.replace(/\.[^.]+$/, '')}.jpg`, dataUrl };
    }
  } catch {
    // Fall back to the original file when canvas encoding is unavailable.
  }
  return { name: file.name, dataUrl: raw };
}

export function AiAssistantView({
  state,
  t,
  initialPrompt,
  onCreateSession,
  onSelectSession,
  onAppendMessage,
  onDeleteSession,
}: AiAssistantViewProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [attachment, setAttachment] = useState<{ name: string; dataUrl: string } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const consumedPromptRef = useRef<string | undefined>(undefined);
  const remoteAiEnabled = isRemoteAiEnabled();

  const activeSession =
    state.chatSessions.find((s) => s.id === state.activeChatId) ?? state.chatSessions[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession?.messages.length, isTyping]);

  const sendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text && !attachment) {
      setError(t.ai.emptyInputError);
      return;
    }
    setError('');

    let targetSessionId = activeSession?.id;
    if (!targetSessionId) {
      targetSessionId = onCreateSession(t.ai.greeting, text.slice(0, 30) || t.ai.newChat);
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text || (attachment ? `📎 ${attachment.name}` : ''),
      timestamp: new Date().toISOString(),
      attachmentName: attachment?.name,
      attachmentDataUrl: attachment?.dataUrl || undefined,
    };

    const attachmentName = attachment?.name;
    const attachmentDataUrl = attachment?.dataUrl;
    const promptText = text || t.ai.imageOnlyPrompt;
    setInput('');
    setAttachment(null);
    onAppendMessage(targetSessionId, userMsg);
    setIsTyping(true);

    try {
      const reply = await generateAiReply(
        promptText,
        state.settings.language,
        attachmentName,
        attachmentDataUrl
      );
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: reply.content,
        timestamp: new Date().toISOString(),
        isDemo: reply.isDemo,
        suggestedFollowUps: reply.suggestedFollowUps,
        ocrUsed: reply.ocrUsed,
      };
      onAppendMessage(targetSessionId!, aiMsg);
      setIsTyping(false);
    } catch (cause) {
      console.error('[Mitq AI] Assistant message failed.', cause);
      const code = cause instanceof Error ? cause.message : '';
      let message = t.ai.requestFailed;
      if (code === 'image_too_large') {
        message = t.ai.imageTooLargeError;
      } else if (
        code === 'invalid_image' ||
        code.startsWith('image_') ||
        code.startsWith('ocr_')
      ) {
        message = t.ai.imageError;
      }
      setError(message);
      setIsTyping(false);
    }
  };

  useEffect(() => {
    if (initialPrompt && consumedPromptRef.current !== initialPrompt) {
      consumedPromptRef.current = initialPrompt;
      void sendMessage(initialPrompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setError('');
      setAttachment(await prepareAttachment(file));
    } catch {
      setError(t.ai.imageError);
    }
  };

  const messages = activeSession?.messages ?? [];

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] lg:h-[calc(100vh-64px)] min-h-[520px] animate-fade-up">
      {/* Header */}
      <header className="flex items-center justify-between gap-3 pb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl overflow-hidden hero-ai-gradient shadow-md shrink-0">
            <SafeImage
              src={APP_ASSETS.robotMascot}
              alt="Mitq AI"
              className="w-full h-full object-cover scale-110"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold text-[#20243A] dark:text-white truncate">
              {t.ai.title}
            </h1>
            <p className="text-xs text-[#6F758A] dark:text-slate-400 truncate">
              {remoteAiEnabled ? t.common.serverNotice : t.common.demoNotice}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowHistory((v) => !v)}
            aria-label={t.ai.history}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
              showHistory
                ? 'bg-[#EEEAFE] dark:bg-[#2A2352] text-[#5C4ED1] dark:text-[#CFC8FF]'
                : 'bg-white dark:bg-[#171B2E] text-[#5A6075] dark:text-slate-300 mitq-card'
            }`}
          >
            <History className="w-4 h-4" />
            <span className="hidden sm:inline">{t.ai.history}</span>
          </button>
          <button
            type="button"
            onClick={() => onCreateSession(t.ai.greeting, t.ai.newChat)}
            aria-label={t.ai.newChat}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7566E8] hover:bg-[#5C4ED1] text-white text-xs font-semibold transition cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span className="hidden sm:inline">{t.ai.newChat}</span>
          </button>
        </div>
      </header>

      {/* Main Split: Optional History Panel + Chat Surface */}
      <div className="flex-1 min-h-0 flex gap-4">
        {showHistory && (
          <aside className="w-64 bg-white dark:bg-[#171B2E] rounded-[24px] p-3 mitq-card flex flex-col shrink-0 overflow-hidden">
            <div className="flex items-center justify-between px-2 pb-2 border-b border-[#ECEEF4] dark:border-slate-800">
              <span className="text-xs font-bold text-[#20243A] dark:text-white">
                {t.ai.history}
              </span>
              <button
                type="button"
                onClick={() => setShowHistory(false)}
                aria-label={t.common.close}
                className="p-1 text-[#777D91] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto pt-2 space-y-1">
              {state.chatSessions.map((session) => (
                <div
                  key={session.id}
                  className={`flex items-center gap-1 rounded-xl p-1 transition ${
                    session.id === activeSession?.id
                      ? 'bg-[#EEEAFE] dark:bg-[#2A2352]'
                      : 'hover:bg-[#F5F6FB] dark:hover:bg-slate-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSession(session.id);
                      setShowHistory(false);
                    }}
                    className="flex-1 text-left px-2 py-2 text-xs font-semibold text-[#20243A] dark:text-white truncate cursor-pointer"
                  >
                    {session.title}
                  </button>
                  {state.chatSessions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteSession(session.id)}
                      aria-label={t.common.delete}
                      className="p-1.5 text-[#9AA0B4] hover:text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Chat Container */}
        <div className="flex-1 min-w-0 bg-white dark:bg-[#171B2E] rounded-[26px] mitq-card flex flex-col overflow-hidden">
          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {messages.length <= 1 && (
              <div className="pb-2">
                <p className="text-xs font-semibold text-[#777D91] dark:text-slate-400 mb-2.5">
                  {t.ai.suggestedTitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.ai.prompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left text-xs font-semibold px-3.5 py-2 rounded-2xl bg-[#F4F1FF] dark:bg-[#2A2352] text-[#5C4ED1] dark:text-[#CFC8FF] hover:bg-[#E7E2FF] dark:hover:bg-[#362E66] transition cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] sm:max-w-[76%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      isUser
                        ? 'bg-[#7566E8] text-white rounded-br-sm'
                        : 'bg-[#F5F6FB] dark:bg-[#222742] text-[#20243A] dark:text-slate-100 rounded-bl-sm'
                    }`}
                  >
                    {msg.attachmentDataUrl && msg.attachmentDataUrl.startsWith('data:image') && (
                      <img
                        src={msg.attachmentDataUrl}
                        alt={msg.attachmentName || 'Attachment'}
                        className="mb-2 max-h-40 rounded-xl object-cover"
                      />
                    )}
                    {msg.content}
                  </div>
                  {!isUser && msg.ocrUsed && (
                    <span className="mt-1 ml-1 text-[10px] font-semibold text-[#8B91A5] dark:text-slate-500">
                      {t.ai.ocrBadge}
                    </span>
                  )}
                  {!isUser &&
                    messages.length > 1 &&
                    msg.suggestedFollowUps &&
                    msg.suggestedFollowUps.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {msg.suggestedFollowUps.map((followUp) => (
                        <button
                          key={followUp}
                          type="button"
                          onClick={() => sendMessage(followUp)}
                          className="text-[11px] font-semibold px-3 py-1.5 rounded-xl bg-[#F7F8FC] dark:bg-[#1E233A] text-[#5C4ED1] dark:text-[#CFC8FF] hover:bg-[#EEEAFE] dark:hover:bg-[#2A2352] transition cursor-pointer"
                        >
                          {followUp}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-[#777D91]">
                <div className="bg-[#F5F6FB] dark:bg-[#222742] rounded-2xl px-4 py-3 inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#7566E8] typing-dot-1" />
                  <span className="w-2 h-2 rounded-full bg-[#7566E8] typing-dot-2" />
                  <span className="w-2 h-2 rounded-full bg-[#7566E8] typing-dot-3" />
                </div>
                <span>{t.ai.typing}</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Attachment Preview */}
          {attachment && (
            <div className="px-4 py-2 bg-[#F7F8FC] dark:bg-[#1E233A] border-t border-[#ECEEF4] dark:border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                {attachment.dataUrl.startsWith('data:image') && (
                  <img
                    src={attachment.dataUrl}
                    alt={attachment.name}
                    className="w-8 h-8 rounded-lg object-cover shrink-0"
                  />
                )}
                <span className="text-xs font-semibold text-[#20243A] dark:text-white truncate">
                  {attachment.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setAttachment(null)}
                aria-label={t.common.close}
                className="p-1 text-[#777D91] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Error banner */}
          {error && (
            <div className="px-4 py-1.5 text-xs font-semibold text-red-500 bg-red-50 dark:bg-red-950/30">
              {error}
            </div>
          )}

          {/* Input Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 sm:p-4 border-t border-[#ECEEF4] dark:border-slate-800 flex items-center gap-2"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf,.txt"
              onChange={handleFileChange}
              className="hidden"
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label={t.ai.attachImage}
              className="p-2.5 rounded-xl bg-[#F5F6FB] dark:bg-[#222742] text-[#5A6075] dark:text-slate-300 hover:text-[#7566E8] transition cursor-pointer shrink-0"
            >
              <ImagePlus className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              aria-label={t.ai.takePhoto}
              className="p-2.5 rounded-xl bg-[#F5F6FB] dark:bg-[#222742] text-[#5A6075] dark:text-slate-300 hover:text-[#7566E8] transition cursor-pointer shrink-0"
            >
              <Camera className="w-5 h-5" />
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (error) setError('');
              }}
              placeholder={t.ai.inputPlaceholder}
              className="flex-1 min-w-0 px-4 py-2.5 rounded-2xl bg-[#F5F6FB] dark:bg-[#222742] text-sm text-[#20243A] dark:text-white placeholder:text-[#8E94A8] focus:outline-none focus:ring-2 focus:ring-[#7566E8]"
            />

            <button
              type="submit"
              disabled={isTyping}
              aria-label={t.ai.send}
              className="p-2.5 rounded-xl bg-[#7566E8] hover:bg-[#5C4ED1] disabled:opacity-50 text-white transition cursor-pointer shrink-0 shadow-md shadow-[#7566E8]/25"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

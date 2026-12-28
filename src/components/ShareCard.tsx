import { useState } from 'react';
import { Check, Copy, MessageCircle, Share2 } from 'lucide-react';
import { getWhatsAppShareUrl, SHARE_APP_TITLE, WHATSAPP_SHARE_TEXT } from '../data/games';

interface ShareCardProps {
  onCopied: () => void;
  onShareFeedback: (message: string, tone?: 'success' | 'info' | 'coin') => void;
  onTap: () => void;
}

async function copyTextSafely(text: string): Promise<boolean> {
  // Primary: modern async Clipboard API
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to textarea/execCommand fallback (common in iframes)
  }

  // Fallback: hidden textarea + execCommand
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ShareCard({ onCopied, onShareFeedback, onTap }: ShareCardProps) {
  const [copied, setCopied] = useState(false);
  const [sharedFlash, setSharedFlash] = useState(false);

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const inviteWithLink = currentUrl ? `${WHATSAPP_SHARE_TEXT}\n${currentUrl}` : WHATSAPP_SHARE_TEXT;

  const triggerCopiedState = () => {
    setCopied(true);
    onCopied();
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleCopyLink = async () => {
    onTap();
    const ok = await copyTextSafely(inviteWithLink);
    if (ok) {
      triggerCopiedState();
    } else {
      onShareFeedback('Could not copy automatically — please use WhatsApp share.', 'info');
    }
  };

  const handleNativeShare = async () => {
    onTap();

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: SHARE_APP_TITLE,
          text: WHATSAPP_SHARE_TEXT,
          url: currentUrl,
        });
        setSharedFlash(true);
        onShareFeedback('Thanks for sharing Kamao Adda!', 'success');
        window.setTimeout(() => setSharedFlash(false), 2000);
        return;
      } catch (err) {
        // Ignore user cancelling the native share sheet
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        // Any other error (e.g. iframe permission policy) falls back to copying link
      }
    }

    const ok = await copyTextSafely(inviteWithLink);
    if (ok) {
      triggerCopiedState();
    } else {
      onShareFeedback('Share is unavailable here — try WhatsApp instead.', 'info');
    }
  };

  const handleWhatsAppClick = () => {
    onTap();
    onShareFeedback('Opening WhatsApp invite...', 'success');
  };

  return (
    <section
      aria-label="Share Kamao Adda"
      className="rounded-3xl bg-gradient-to-br from-[#1f2448] to-[#171a36] p-5 shadow-xl shadow-black/25 ring-1 ring-white/10"
    >
      <div className="space-y-4">
        <div className="space-y-1">
          <h3 className="font-display text-lg font-bold tracking-tight text-white">
            Invite friends to Kamao Adda
          </h3>
          <p className="text-sm text-slate-300">
            Share all 6 games with your squad using Share, Copy Link, or WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {/* 1. Native Share button with clipboard fallback */}
          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-sky-500/20 transition-transform duration-150 hover:brightness-110 active:scale-[0.97] whitespace-nowrap cursor-pointer"
          >
            {sharedFlash ? (
              <>
                <Check className="h-4 w-4 shrink-0" />
                <span>Shared</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4 shrink-0" />
                <span>Share</span>
              </>
            )}
          </button>

          {/* 2. Copy Link button with textarea/execCommand fallback */}
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-white/12 px-4 py-2.5 text-sm font-bold text-white transition-all duration-150 hover:bg-white/20 active:scale-[0.97] whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>Link copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0 text-slate-200" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          {/* 3. WhatsApp Share link */}
          <a
            href={getWhatsAppShareUrl(currentUrl)}
            onClick={handleWhatsAppClick}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/20 transition-transform duration-150 hover:bg-emerald-400 active:scale-[0.97] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>Share on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

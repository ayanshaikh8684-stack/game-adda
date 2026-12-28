import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { getWhatsAppShareUrl, WHATSAPP_SHARE_TEXT } from '../data/games';

interface ShareCardProps {
  onCopied: () => void;
  onTap: () => void;
}

export function ShareCard({ onCopied, onTap }: ShareCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    onTap();
    const shareUrl = window.location.href;
    const textToCopy = `${WHATSAPP_SHARE_TEXT}\n${shareUrl}`;

    let success = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      onCopied();
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      aria-label="Share Game Adda"
      className="rounded-3xl bg-gradient-to-br from-[#1f2448] to-[#171a36] p-5 shadow-xl shadow-black/25 ring-1 ring-white/10"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 className="font-display text-lg font-bold tracking-tight text-white">
            Invite friends to play
          </h3>
          <p className="text-sm text-slate-300">
            Share Game Adda on WhatsApp or copy the invite link in one tap.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={getWhatsAppShareUrl()}
            onClick={onTap}
            className="inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-transform duration-150 hover:bg-emerald-400 active:scale-[0.97] whitespace-nowrap"
          >
            <Share2 className="h-4 w-4 shrink-0" />
            <span>Share on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-white/15 active:scale-[0.97] whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0 text-slate-200" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

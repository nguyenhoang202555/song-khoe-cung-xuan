import { Phone } from "lucide-react";

function FloatingContactButtons() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href="tel:0395051339"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-emeraldDeep px-4 py-3 text-sm font-extrabold text-goldSoft shadow-[0_18px_48px_rgba(0,0,0,0.28)] ring-1 ring-gold/40 transition hover:bg-emeraldInk"
        aria-label="Gọi hotline"
      >
        <Phone className="h-4 w-4" />
        <span className="hidden sm:inline">Gọi hotline</span>
      </a>
      <a
        href="https://zalo.me/0395051339"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-sm font-extrabold text-emeraldDeep shadow-gold transition hover:bg-goldSoft"
        aria-label="Nhắn Zalo"
      >
        <img src="/icons/zalo.svg" alt="" className="h-7 w-7 rounded-full" />
        <span className="hidden sm:inline">Nhắn Zalo</span>
      </a>
    </div>
  );
}

export default FloatingContactButtons;

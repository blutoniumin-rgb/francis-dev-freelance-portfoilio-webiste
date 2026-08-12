import { cn } from "@/lib/utils";

export function BorderBeam({ className }: { className?: string }) { return <span aria-hidden className={cn("border-beam", className)} />; }

export function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return <div className="marquee" aria-label="Core technologies"><div className="marquee-track">{loop.map((item, i) => <span className="skill-pill" key={`${item}-${i}`}>{item}<i /></span>)}</div></div>;
}

export function ShimmerButton({ children, className = "" }: { children: React.ReactNode; className?: string }) { return <span className={cn("shimmer-button", className)}>{children}</span>; }

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return <svg aria-hidden className="whatsapp-icon" viewBox="0 0 24 24" width={size} height={size} fill="currentColor"><path d="M12.04 2a9.84 9.84 0 0 0-8.46 14.86L2 22l5.27-1.53A9.99 9.99 0 1 0 12.04 2Zm0 18.17a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.13.9.93-3.05-.2-.32A8.17 8.17 0 1 1 12.04 20.17Zm4.48-6.12c-.25-.13-1.47-.73-1.7-.81-.23-.09-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06a6.7 6.7 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.7c-.14-.25-.01-.39.11-.51.12-.12.25-.3.38-.45.13-.15.17-.26.25-.43.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.2-.49-.42-.42-.57-.43h-.49c-.17 0-.45.06-.68.32-.23.25-.9.88-.9 2.15 0 1.26.92 2.48 1.05 2.65.13.17 1.81 2.76 4.38 3.88.61.26 1.09.42 1.46.54.61.19 1.17.16 1.61.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.22-.17-.47-.3Z" /></svg>;
}

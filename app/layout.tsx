import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import PaymentModal from "@/components/PaymentModal";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Spark — Dating App",
  description: "Find your spark. A Tinder-style dating app demo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-neutral-950 antialiased`}>
        {/* Desktop centering wrapper */}
        <div className="min-h-screen flex items-center justify-center bg-neutral-950 md:p-8">
          {/* Phone frame */}
          <div className="relative w-full max-w-sm h-[812px] bg-[#0f0f13] rounded-[48px] overflow-hidden shadow-2xl shadow-black/60 border border-white/5 flex flex-col md:ring-1 md:ring-white/10">
            {/* Status bar */}
            <div className="flex items-center justify-between px-8 pt-3 pb-1 shrink-0">
              <span className="text-white text-xs font-semibold">9:41</span>
              <div className="flex items-center gap-1.5">
                <div className="flex gap-0.5 items-end">
                  {[3, 4, 5, 6].map((h, i) => (
                    <div key={i} className="w-1 rounded-sm bg-white/70" style={{ height: h }} />
                  ))}
                </div>
                <svg className="w-4 h-3 text-white/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
                  <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
                  <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
                  <line x1="12" y1="20" x2="12.01" y2="20"/>
                </svg>
                <div className="w-6 h-3 rounded-sm border border-white/40 flex items-center px-0.5">
                  <div className="w-4 h-1.5 bg-green-400 rounded-sm" />
                </div>
              </div>
            </div>

            {/* Page content */}
            <main className="flex-1 overflow-hidden relative">
              {children}
            </main>

            {/* Payment Checkout Modal Overlay */}
            <PaymentModal />

            {/* Bottom navigation */}
            <BottomNav />

            {/* Home indicator */}
            <div className="flex justify-center pb-2 pt-1 shrink-0">
              <div className="w-28 h-1 bg-white/20 rounded-full" />
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}

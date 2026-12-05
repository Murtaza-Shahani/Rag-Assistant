// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Sidebar } from "@/components/layout/Sidebar";
import "./globals.css";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { Toaster } from "sonner";
import { Header } from "@/components/layout/Header";
//import { ChatWidget } from "@/components/chat/ChatWidget";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DocuRAG | Knowledge Assistant",
  description: "Personal RAG assistant for your documents",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full font-sans">
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          {/* Only this area scrolls; the sidebar stays fixed */}
          {/* <main className="flex-1 overflow-y-auto">{children}</main> */}

          {/* Right side: header on top, page content below */}
          <div className="flex min-w-0 flex-1 flex-col">
            <Header />
            {/* Only this area scrolls; the sidebar and header stay fixed */}
            <main className="flex-1 overflow-y-auto">{children}</main>
          </div>
        </div>
        <ChatWidget />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}

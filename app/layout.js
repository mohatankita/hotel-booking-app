import Header from "@/components/Header";
import "./globals.css";
import { ToastProvider } from "@/components/UI/Toast";

import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: "Grand Hotel",
  description: "This is grand hotel booking application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastProvider>
          <Header />
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}

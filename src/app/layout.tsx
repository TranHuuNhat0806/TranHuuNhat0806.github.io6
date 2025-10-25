import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Trần Hữu Nhật - Blog Lập Trình Mạng",
  description:
    "Blog cá nhân chia sẻ kiến thức lập trình Java và JavaScript. Sinh viên năm 4 - Công nghệ Phần mềm tại HUTECH.",
  keywords:
    "lập trình Java, JavaScript, lập trình mạng, blog công nghệ, HUTECH, Trần Hữu Nhật",
  authors: [{ name: "Trần Hữu Nhật" }],
  openGraph: {
    title: "Trần Hữu Nhật - Blog Lập Trình Mạng",
    description: "Blog cá nhân chia sẻ kiến thức lập trình Java và JavaScript",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

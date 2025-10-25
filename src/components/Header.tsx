"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Code2 } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 text-white hover:text-blue-200 transition-all duration-300 hover:scale-105 animate-fade-in-left"
          >
            <Code2 className="h-8 w-8" />
            <span className="text-xl font-bold">Trần Hữu Nhật</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 animate-fade-in-right">
            <Link
              href="/"
              className="text-white hover:text-blue-200 transition-all duration-300 font-medium hover:scale-110"
            >
              🏠 Trang Chủ
            </Link>
            <Link
              href="/blog"
              className="text-white hover:text-blue-200 transition-all duration-300 font-medium hover:scale-110"
            >
              📝 Blog
            </Link>
            <Link
              href="/about"
              className="text-white hover:text-blue-200 transition-all duration-300 font-medium hover:scale-110"
            >
              👨‍💻 Giới Thiệu
            </Link>
            <Link
              href="/contact"
              className="text-white hover:text-blue-200 transition-all duration-300 font-medium hover:scale-110"
            >
              📧 Liên Hệ
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-white hover:text-blue-200 transition-all duration-300 hover:scale-110"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-blue-300 animate-fade-in-up">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-white hover:text-blue-200 transition-all duration-300 font-medium hover:scale-105"
                onClick={() => setIsMenuOpen(false)}
              >
                🏠 Trang Chủ
              </Link>
              <Link
                href="/blog"
                className="text-white hover:text-blue-200 transition-all duration-300 font-medium hover:scale-105"
                onClick={() => setIsMenuOpen(false)}
              >
                📝 Blog
              </Link>
              <Link
                href="/about"
                className="text-white hover:text-blue-200 transition-all duration-300 font-medium hover:scale-105"
                onClick={() => setIsMenuOpen(false)}
              >
                👨‍💻 Giới Thiệu
              </Link>
              <Link
                href="/contact"
                className="text-white hover:text-blue-200 transition-all duration-300 font-medium hover:scale-105"
                onClick={() => setIsMenuOpen(false)}
              >
                📧 Liên Hệ
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

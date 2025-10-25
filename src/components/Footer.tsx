import { Github, Mail, Facebook, Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Thông tin cá nhân */}
          <div className="space-y-4 animate-fade-in-left">
            <div className="flex items-center space-x-2">
              <Code2 className="h-6 w-6 text-blue-400" />
              <h3 className="text-lg font-semibold">Trần Hữu Nhật</h3>
            </div>
            <p className="text-gray-300">
              Sinh viên năm 4 - Công nghệ Phần mềm
              <br />
              Đại học Công nghệ TP. Hồ Chí Minh (HUTECH)
            </p>
          </div>

          {/* Liên kết nhanh */}
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="text-lg font-semibold">Liên kết nhanh</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/"
                  className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-105"
                >
                  Trang chủ
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-105"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-105"
                >
                  Giới thiệu
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-105"
                >
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Liên hệ */}
          <div className="space-y-4 animate-fade-in-right">
            <h3 className="text-lg font-semibold">Liên hệ</h3>
            <div className="space-y-3">
              <a
                href="mailto:tranhuunhata@gmail.com"
                className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-105"
              >
                <Mail className="h-4 w-4" />
                <span>tranhuunhata@gmail.com</span>
              </a>
              <a
                href="https://github.com/TranHuuNhat0806"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-105"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.facebook.com/thn.vintage/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-all duration-300 hover:scale-105"
              >
                <Facebook className="h-4 w-4" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Trần Hữu Nhật. Tất cả quyền được bảo lưu.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Được xây dựng với Next.js và Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

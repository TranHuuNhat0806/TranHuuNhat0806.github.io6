import Link from "next/link";
import {
  Github,
  Mail,
  Facebook,
  Code2,
  BookOpen,
  Target,
  Award,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center hover-lift animate-fade-in-up">
                <Code2 className="h-16 w-16 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 gradient-text animate-fade-in-up">
                Trần Hữu Nhật
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-2 animate-fade-in-up">
                Sinh viên năm 4 - Công nghệ Phần mềm
              </p>
              <p className="text-lg text-gray-500 animate-fade-in-up">
                Đại học Công nghệ TP. Hồ Chí Minh (HUTECH)
              </p>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6 mb-12 animate-fade-in-up">
              <a
                href="mailto:tranhuunhata@gmail.com"
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover-lift"
              >
                <Mail className="h-6 w-6 text-blue-600" />
              </a>
              <a
                href="https://github.com/TranHuuNhat0806"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover-lift"
              >
                <Github className="h-6 w-6 text-gray-800" />
              </a>
              <a
                href="https://www.facebook.com/thn.vintage/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover-lift"
              >
                <Facebook className="h-6 w-6 text-blue-600" />
              </a>
            </div>

            {/* CTA Button */}
            <Link
              href="/blog"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl hover-lift animate-fade-in-up"
            >
              <BookOpen className="h-5 w-5 mr-2" />
              Khám phá Blog của tôi
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Về tôi
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Tôi là một sinh viên đam mê lập trình, đặc biệt quan tâm đến việc
              phát triển ứng dụng web và lập trình mạng. Blog này là nơi tôi
              chia sẻ những kiến thức và kinh nghiệm học tập của mình.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mục tiêu nghề nghiệp */}
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover-lift animate-fade-in-left">
              <Target className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Mục tiêu nghề nghiệp
              </h3>
              <p className="text-gray-600">
                Trở thành một Full-stack Developer chuyên nghiệp, tập trung vào
                phát triển ứng dụng web hiện đại với Java và JavaScript.
              </p>
            </div>

            {/* Kỹ năng */}
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover-lift animate-fade-in-up">
              <Code2 className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Kỹ năng chính
              </h3>
              <p className="text-gray-600">
                Java, JavaScript, React, Node.js, HTML/CSS, Database Management,
                và các công nghệ web hiện đại.
              </p>
            </div>

            {/* Học tập */}
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl hover-lift animate-fade-in-right">
              <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Học tập
              </h3>
              <p className="text-gray-600">
                Sinh viên năm 4 chuyên ngành Công nghệ Phần mềm tại HUTECH, đang
                tích cực học hỏi và phát triển kỹ năng lập trình.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Bài viết mới nhất
            </h2>
            <p className="text-lg text-gray-600">
              Khám phá những bài viết chia sẻ về lập trình Java và JavaScript
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sample blog posts preview */}
            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover-lift animate-fade-in-left">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                    Java cơ bản
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Giới thiệu về Java và OOP
                </h3>
                <p className="text-gray-600 mb-4">
                  Tìm hiểu về ngôn ngữ lập trình Java và các khái niệm cơ bản
                  của Lập trình hướng đối tượng...
                </p>
                <div className="text-sm text-gray-500">
                  Đăng ngày: 15/01/2025
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover-lift animate-fade-in-up">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                    JavaScript
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  DOM và Event Handling
                </h3>
                <p className="text-gray-600 mb-4">
                  Cách làm việc với DOM và xử lý sự kiện trong JavaScript một
                  cách hiệu quả...
                </p>
                <div className="text-sm text-gray-500">
                  Đăng ngày: 12/01/2025
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover-lift animate-fade-in-right">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <span className="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full">
                    Lập trình mạng
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Fetch API và AJAX
                </h3>
                <p className="text-gray-600 mb-4">
                  Hướng dẫn sử dụng Fetch API để giao tiếp với server và xử lý
                  dữ liệu...
                </p>
                <div className="text-sm text-gray-500">
                  Đăng ngày: 10/01/2025
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/blog"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl hover-lift animate-fade-in-up"
            >
              <BookOpen className="h-5 w-5 mr-2" />
              Xem tất cả bài viết
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

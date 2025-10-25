"use client";

import {
  Github,
  Mail,
  Facebook,
  Code2,
  BookOpen,
  Target,
  Award,
  MapPin,
  Calendar,
  User,
  Upload,
} from "lucide-react";
import { useState } from "react";

export default function AboutPage() {
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative w-32 h-32 mx-auto mb-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center overflow-hidden">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="h-16 w-16 text-white" />
            )}
            <label className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
              <Upload className="h-6 w-6 text-white" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Trần Hữu Nhật</h1>
          <p className="text-xl md:text-2xl mb-2">
            Sinh viên năm 4 - Công nghệ Phần mềm
          </p>
          <p className="text-lg text-blue-100">
            Đại học Công nghệ TP. Hồ Chí Minh (HUTECH)
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Personal Info */}
            <div className="p-8 border-b">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Thông tin cá nhân
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">
                      TP. Hồ Chí Minh, Việt Nam
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Sinh viên năm 4</span>
                  </div>
                  <div className="flex items-center">
                    <Code2 className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-gray-700">Công nghệ Phần mềm</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-blue-600 mr-3" />
                    <a
                      href="mailto:tranhuunhata@gmail.com"
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      tranhuunhata@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Github className="h-5 w-5 text-blue-600 mr-3" />
                    <a
                      href="https://github.com/TranHuuNhat0806"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      GitHub Profile
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Facebook className="h-5 w-5 text-blue-600 mr-3" />
                    <a
                      href="https://www.facebook.com/thn.vintage/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      Facebook Profile
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* About Me */}
            <div className="p-8 border-b">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Về tôi</h2>
              <div className="prose prose-lg text-gray-700">
                <p className="mb-4">
                  Xin chào! Tôi là Trần Hữu Nhật, một sinh viên năm 4 chuyên
                  ngành Công nghệ Phần mềm tại Đại học Công nghệ TP. Hồ Chí Minh
                  (HUTECH).
                </p>
                <p className="mb-4">
                  Tôi có niềm đam mê lớn với lập trình, đặc biệt là phát triển
                  ứng dụng web và lập trình mạng. Trong quá trình học tập, tôi
                  đã tích lũy được kinh nghiệm về Java, JavaScript, và các công
                  nghệ web hiện đại.
                </p>
                <p className="mb-4">
                  Blog này là nơi tôi chia sẻ những kiến thức và kinh nghiệm học
                  tập của mình, với hy vọng có thể giúp đỡ các bạn sinh viên
                  khác trong hành trình học lập trình.
                </p>
                <p>
                  Tôi tin rằng việc chia sẻ kiến thức không chỉ giúp người khác
                  mà còn giúp bản thân mình hiểu sâu hơn về các khái niệm lập
                  trình.
                </p>
              </div>
            </div>

            {/* Skills */}
            <div className="p-8 border-b">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Kỹ năng chính
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Lập trình
                  </h3>
                  <div className="space-y-3">
                    {[
                      { name: "Java", level: 85 },
                      { name: "JavaScript", level: 80 },
                      { name: "HTML/CSS", level: 90 },
                      { name: "React", level: 70 },
                      { name: "Node.js", level: 65 },
                    ].map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">
                            {skill.name}
                          </span>
                          <span className="text-sm text-gray-500">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Công cụ & Framework
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Spring Boot",
                      "Express.js",
                      "Git",
                      "MySQL",
                      "MongoDB",
                      "Docker",
                      "VS Code",
                      "IntelliJ IDEA",
                      "Postman",
                      "Figma",
                    ].map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Goals */}
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Mục tiêu nghề nghiệp
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                  <Target className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Full-stack Developer
                  </h3>
                  <p className="text-gray-600">
                    Trở thành một Full-stack Developer chuyên nghiệp, có khả
                    năng phát triển cả frontend và backend.
                  </p>
                </div>

                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                  <BookOpen className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Continuous Learning
                  </h3>
                  <p className="text-gray-600">
                    Không ngừng học hỏi và cập nhật kiến thức về các công nghệ
                    mới trong lĩnh vực phát triển phần mềm.
                  </p>
                </div>

                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                  <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Tech Leader
                  </h3>
                  <p className="text-gray-600">
                    Phát triển kỹ năng lãnh đạo và mentoring để có thể dẫn dắt
                    team trong các dự án lớn.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Kết nối với tôi
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Hãy liên hệ nếu bạn muốn thảo luận về lập trình hoặc có câu hỏi gì!
          </p>

          <div className="flex justify-center space-x-6">
            <a
              href="mailto:tranhuunhata@gmail.com"
              className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Mail className="h-5 w-5 mr-2" />
              Gửi Email
            </a>
            <a
              href="https://github.com/TranHuuNhat0806"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-white text-gray-800 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Github className="h-5 w-5 mr-2" />
              GitHub
            </a>
            <a
              href="https://www.facebook.com/thn.vintage/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Facebook className="h-5 w-5 mr-2" />
              Facebook
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

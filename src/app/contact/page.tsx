import { Mail, Phone, MapPin, Send, Github, Facebook } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Liên hệ với tôi
          </h1>
          <p className="text-xl md:text-2xl text-blue-100">
            Hãy kết nối và thảo luận về lập trình!
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Gửi tin nhắn
              </h2>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="Nhập họ và tên của bạn"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Chủ đề
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Chủ đề tin nhắn"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Tin nhắn *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Viết tin nhắn của bạn ở đây..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Gửi tin nhắn
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Details */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Thông tin liên hệ
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-blue-600 mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Email</h3>
                      <a
                        href="mailto:tranhuunhata@gmail.com"
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        tranhuunhata@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-blue-600 mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Địa chỉ</h3>
                      <p className="text-gray-600">TP. Hồ Chí Minh, Việt Nam</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-blue-600 mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Trường học
                      </h3>
                      <p className="text-gray-600">
                        Đại học Công nghệ TP. Hồ Chí Minh (HUTECH)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Mạng xã hội
                </h2>

                <div className="space-y-4">
                  <a
                    href="https://github.com/TranHuuNhat0806"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <Github className="h-6 w-6 text-gray-800 mr-4" />
                    <div>
                      <h3 className="font-semibold text-gray-900">GitHub</h3>
                      <p className="text-gray-600">Xem các dự án của tôi</p>
                    </div>
                  </a>

                  <a
                    href="https://www.facebook.com/thn.vintage/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <Facebook className="h-6 w-6 text-blue-600 mr-4" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Facebook</h3>
                      <p className="text-gray-600">Kết nối trên Facebook</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Response Time */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Thời gian phản hồi
                </h3>
                <p className="text-gray-600">
                  Tôi thường phản hồi email trong vòng 24 giờ. Nếu bạn có câu
                  hỏi khẩn cấp, hãy liên hệ qua Facebook để được phản hồi nhanh
                  hơn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Câu hỏi thường gặp
            </h2>
            <p className="text-lg text-gray-600">
              Một số câu hỏi thường gặp về blog và lập trình
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Blog này viết về chủ đề gì?",
                answer:
                  "Blog tập trung vào lập trình Java, JavaScript và các công nghệ web hiện đại. Tôi chia sẻ kiến thức từ cơ bản đến nâng cao, phù hợp cho sinh viên và người mới bắt đầu học lập trình.",
              },
              {
                question: "Tôi có thể sử dụng code mẫu trong blog không?",
                answer:
                  "Tất cả code mẫu trong blog đều miễn phí sử dụng cho mục đích học tập. Tuy nhiên, nếu bạn sử dụng cho dự án thương mại, hãy ghi rõ nguồn gốc.",
              },
              {
                question: "Làm thế nào để đóng góp cho blog?",
                answer:
                  "Bạn có thể gửi đề xuất bài viết, báo lỗi hoặc cải thiện thông qua email hoặc GitHub. Tôi rất hoan nghênh mọi đóng góp từ cộng đồng!",
              },
              {
                question: "Blog có cập nhật thường xuyên không?",
                answer:
                  "Tôi cố gắng đăng bài viết mới mỗi tuần. Bạn có thể đăng ký nhận thông báo để không bỏ lỡ bài viết mới.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

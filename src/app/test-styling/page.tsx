export default function TestStylingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          Test Tailwind CSS
        </h1>

        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Kiểm tra Styling
          </h2>
          <p className="text-gray-600 mb-4">
            Nếu bạn thấy màu sắc và styling này, Tailwind CSS đã hoạt động!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-100 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800">Màu xanh</h3>
              <p className="text-blue-600">Tailwind đang hoạt động</p>
            </div>
            <div className="bg-green-100 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800">Màu xanh lá</h3>
              <p className="text-green-600">Styling đã được áp dụng</p>
            </div>
            <div className="bg-purple-100 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-800">Màu tím</h3>
              <p className="text-purple-600">CSS đã load thành công</p>
            </div>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors">
            Nút Test
          </button>
        </div>

        <div className="text-center">
          <p className="text-white text-lg">
            Nếu trang này hiển thị đúng màu sắc và layout, vấn đề styling đã
            được giải quyết!
          </p>
        </div>
      </div>
    </div>
  );
}

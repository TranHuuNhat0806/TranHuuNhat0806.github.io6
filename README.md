# Blog Cá Nhân - Trần HỮu Nhật

Blog cá nhân chia sẻ kiến thức về lập trình Java và JavaScript, được xây dựng với Next.js và Tailwind CSS.

## 🚀 Tính năng

- **Trang chủ**: Giới thiệu cá nhân và mục tiêu nghề nghiệp
- **Blog**: 9 bài viết về lập trình Java và JavaScript
- **Responsive Design**: Tối ưu cho mọi thiết bị
- **SEO Optimized**: Tối ưu hóa cho công cụ tìm kiếm
- **Modern UI**: Giao diện hiện đại với animations
- **Static Site**: Deploy dễ dàng trên GitHub Pages

## 📚 Nội dung Blog

### Java

1. Giới thiệu về Java và Lập trình Hướng Đối tượng (OOP)
2. Java Collections Framework - Cấu trúc dữ liệu trong Java
3. Exception Handling trong Java - Xử lý lỗi hiệu quả
4. Multithreading trong Java - Lập trình đa luồng
5. Spring Boot Cơ bản - Xây dựng REST API

### JavaScript

1. DOM và Event Handling trong JavaScript
2. Fetch API và AJAX trong JavaScript
3. Async/Await và Promises trong JavaScript
4. ES6+ Features trong JavaScript - Cú pháp hiện đại
5. Modern JavaScript Frameworks - React, Vue, Angular

## 🛠️ Công nghệ sử dụng

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Icons**: Lucide React
- **Content**: Markdown với Gray Matter
- **Deployment**: GitHub Pages / Vercel

## 📦 Cài đặt và chạy dự án

### Yêu cầu hệ thống

- Node.js 18+
- npm hoặc yarn

### Cài đặt dependencies

```bash
npm install
```

### Chạy development server

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

### Build cho production

```bash
npm run build
```

## 🚀 Deployment

### Option 1: GitHub Pages

1. **Tạo repository trên GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/blog-huu-nhat.git
   git push -u origin main
   ```

2. **Cấu hình GitHub Actions**

   - Tạo file `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]
     pull_request:
       branches: [main]

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest

       steps:
         - name: Checkout
           uses: actions/checkout@v3

         - name: Setup Node.js
           uses: actions/setup-node@v3
           with:
             node-version: "18"
             cache: "npm"

         - name: Install dependencies
           run: npm ci

         - name: Build
           run: npm run build

         - name: Deploy to GitHub Pages
           uses: peaceiris/actions-gh-pages@v3
           if: github.ref == 'refs/heads/main'
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./out
   ```

3. **Enable GitHub Pages**
   - Vào Settings > Pages
   - Chọn Source: GitHub Actions
   - Website sẽ được deploy tại: `https://username.github.io/blog-huu-nhat`

### Option 2: Vercel (Khuyến nghị)

1. **Install Vercel CLI**

   ```bash
   npm i -g vercel
   ```

2. **Deploy**

   ```bash
   vercel
   ```

3. **Hoặc connect GitHub repository**
   - Truy cập [vercel.com](https://vercel.com)
   - Import project từ GitHub
   - Deploy tự động

### Option 3: Netlify

1. **Build command**: `npm run build`
2. **Publish directory**: `out`
3. **Deploy**: Connect GitHub repository

## 📁 Cấu trúc dự án

```
blog-huu-nhat/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   ├── blog/              # Blog pages
│   │   ├── about/             # About page
│   │   └── contact/            # Contact page
│   ├── components/            # React components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── content/               # Blog posts (Markdown)
│   │   └── posts/
│   └── lib/                   # Utilities
│       └── posts.ts
├── public/                    # Static assets
├── next.config.js             # Next.js config
├── tailwind.config.js         # Tailwind config
└── package.json
```

## ✏️ Thêm bài viết mới

1. **Tạo file Markdown** trong `src/content/posts/`
2. **Thêm frontmatter**:

   ```markdown
   ---
   title: "Tiêu đề bài viết"
   slug: "slug-bai-viet"
   date: "2025-01-01"
   tags: ["Java", "JavaScript"]
   excerpt: "Mô tả ngắn về bài viết"
   author: "Trần HỮu Nhật"
   ---

   # Nội dung bài viết
   ```

3. **Bài viết sẽ tự động xuất hiện** trong blog

## 🎨 Customization

### Thay đổi thông tin cá nhân

- Cập nhật trong `src/app/layout.tsx`
- Cập nhật trong `src/components/Header.tsx`
- Cập nhật trong `src/components/Footer.tsx`

### Thay đổi màu sắc

- Cập nhật trong `tailwind.config.js`
- Hoặc thay đổi class trong components

### Thêm trang mới

1. Tạo folder trong `src/app/`
2. Tạo `page.tsx`
3. Thêm link trong navigation

## 📱 Responsive Design

Website được tối ưu cho:

- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1280px+)

## 🔍 SEO Features

- ✅ Meta tags tối ưu
- ✅ Open Graph tags
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ Structured data
- ✅ Semantic HTML

## 📊 Performance

- ✅ Static Site Generation (SSG)
- ✅ Image optimization
- ✅ Code splitting
- ✅ Lazy loading
- ✅ Minified CSS/JS

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Tạo Pull Request

## 📄 License

Dự án này được phát hành dưới MIT License. Xem file `LICENSE` để biết thêm chi tiết.

## 📞 Liên hệ

- **Email**: tranhuunhata@gmail.com
- **GitHub**: [github.com/username](https://github.com/username)
- **Facebook**: [facebook.com/username](https://facebook.com/username)

## 🙏 Acknowledgments

- Next.js team cho framework tuyệt vời
- Tailwind CSS team cho utility-first CSS
- Lucide team cho icon set đẹp
- Cộng đồng open source

---

**Được xây dựng với ❤️ bởi Trần HỮu Nhật**

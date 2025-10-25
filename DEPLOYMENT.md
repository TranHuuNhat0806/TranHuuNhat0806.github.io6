# 🚀 Hướng dẫn Deploy Blog lên GitHub Pages

Hướng dẫn chi tiết để deploy blog cá nhân lên GitHub Pages miễn phí.

## 📋 Yêu cầu trước khi bắt đầu

- Tài khoản GitHub
- Git đã cài đặt trên máy
- Node.js 18+ đã cài đặt
- Code editor (VS Code khuyến nghị)

## 🎯 Các bước thực hiện

### Bước 1: Tạo Repository trên GitHub

1. **Đăng nhập GitHub** và tạo repository mới
2. **Đặt tên repository**: `blog-huu-nhat` (hoặc tên khác)
3. **Chọn Public** để có thể sử dụng GitHub Pages miễn phí
4. **Không** tích chọn "Add a README file"
5. **Click "Create repository"**

### Bước 2: Clone và Setup dự án

```bash
# Clone repository về máy
git clone https://github.com/username/blog-huu-nhat.git
cd blog-huu-nhat

# Copy toàn bộ code blog vào thư mục này
# (Copy tất cả files từ thư mục blog-huu-nhat đã tạo)

# Cài đặt dependencies
npm install
```

### Bước 3: Cấu hình GitHub Actions

1. **Tạo thư mục workflows**:

```bash
mkdir -p .github/workflows
```

2. **Tạo file deploy.yml** (đã có sẵn trong dự án):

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
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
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

### Bước 4: Cấu hình Next.js cho Static Export

File `next.config.js` đã được cấu hình sẵn:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    appDir: true,
  },
};

module.exports = nextConfig;
```

### Bước 5: Test build locally

```bash
# Test build để đảm bảo không có lỗi
npm run build

# Kiểm tra thư mục 'out' được tạo
ls -la out/
```

### Bước 6: Push code lên GitHub

```bash
# Add tất cả files
git add .

# Commit với message
git commit -m "Initial blog setup"

# Push lên GitHub
git push origin main
```

### Bước 7: Enable GitHub Pages

1. **Vào repository** trên GitHub
2. **Click tab "Settings"**
3. **Scroll xuống phần "Pages"** (bên trái)
4. **Chọn Source**: "GitHub Actions"
5. **Save**

### Bước 8: Kiểm tra deployment

1. **Vào tab "Actions"** trong repository
2. **Xem workflow "Deploy to GitHub Pages"** đang chạy
3. **Chờ 2-3 phút** để build hoàn tất
4. **Website sẽ có sẵn tại**: `https://username.github.io/blog-huu-nhat`

## 🔧 Troubleshooting

### Lỗi thường gặp:

#### 1. Build failed

```bash
# Kiểm tra Node.js version
node --version  # Phải >= 18

# Clear cache và reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 2. GitHub Actions không chạy

- Kiểm tra file `.github/workflows/deploy.yml` có đúng syntax
- Đảm bảo file được commit và push lên GitHub
- Kiểm tra tab "Actions" có được enable không

#### 3. Website không load

- Kiểm tra GitHub Pages settings
- Đảm bảo chọn "GitHub Actions" làm source
- Chờ 5-10 phút sau khi deploy

#### 4. 404 errors

- Kiểm tra `next.config.js` có `trailingSlash: true`
- Đảm bảo tất cả links sử dụng relative paths

## 🎨 Custom Domain (Tùy chọn)

### Thêm custom domain:

1. **Mua domain** từ nhà cung cấp (Namecheap, GoDaddy, etc.)
2. **Tạo file CNAME** trong thư mục `public/`:

```
yourdomain.com
```

3. **Cấu hình DNS**:
   - Type: CNAME
   - Name: www
   - Value: username.github.io
4. **Cập nhật GitHub Pages settings** với custom domain

## 📱 Mobile Testing

Sau khi deploy, test trên mobile:

- [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- [PageSpeed Insights](https://pagespeed.web.dev/)

## 🔄 Cập nhật blog

### Thêm bài viết mới:

1. Tạo file `.md` trong `src/content/posts/`
2. Commit và push:

```bash
git add .
git commit -m "Add new blog post"
git push origin main
```

### Cập nhật thông tin cá nhân:

1. Sửa trong các file components
2. Commit và push

## 📊 Analytics (Tùy chọn)

### Thêm Google Analytics:

1. **Tạo Google Analytics account**
2. **Thêm tracking code** vào `src/app/layout.tsx`:

```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `}
</Script>
```

## 🎉 Kết quả

Sau khi hoàn thành, bạn sẽ có:

- ✅ Blog cá nhân chuyên nghiệp
- ✅ 9 bài viết về lập trình
- ✅ Responsive design
- ✅ SEO optimized
- ✅ Miễn phí hosting
- ✅ Custom domain (nếu muốn)
- ✅ Analytics (nếu cần)

## 🔗 Links hữu ích

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [GitHub Pages](https://pages.github.com/)
- [GitHub Actions](https://docs.github.com/en/actions)

---

**Chúc bạn deploy thành công! 🚀**

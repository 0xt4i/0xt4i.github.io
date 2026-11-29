# Portfolio 0xt4i

Portfolio của Tai Huu Nguyen, DevOps Engineer. Trang giới thiệu kinh nghiệm, dự án và nghiên cứu, với [Certification Hub](https://0xt4i.github.io/certification-hub/) là dự án nổi bật.

Giao diện mặc định dùng tiếng Anh. Nút EN / VI trên thanh điều hướng chuyển ngôn ngữ và lưu lựa chọn trong trình duyệt.

## Chạy trên máy

Dùng Node.js 24 và npm.

```sh
npm ci
npm run dev
```

Mở [http://localhost:5173/](http://localhost:5173/).

## Kiểm tra bản build

```sh
npm run lint
npm run build
npm run preview
```

Bản build nằm trong `dist/`. Mở [http://localhost:4173/](http://localhost:4173/) để kiểm tra bản build. Trên desktop, dùng Tab và Enter để kiểm tra liên kết bỏ qua điều hướng, các mục điều hướng và nút mở Hub. Trên mobile, kiểm tra các liên kết tương tự bằng thao tác chạm.

## Cảnh 3D đầu trang

Kéo mô hình cụm máy chủ để xoay, hoặc dùng các nút xoay và đặt lại góc nhìn bằng bàn phím. Khi cuộn về mục Dự án, GSAP ScrollTrigger dịch chuyển camera theo tiến độ cuộn. Trên điện thoại, cảnh dùng độ phân giải thấp hơn và giảm biên độ camera. Cảnh được tải riêng sau nội dung, chỉ vẽ lại khi cần, và dùng ảnh WebP nếu WebGL 2 không khả dụng hoặc bật giảm chuyển động.

Mô hình, vật liệu và texture của cảnh được tạo bằng mã trong `src/hero/`.

## Xuất bản lên GitHub Pages

1. Trong repo `0xt4i/0xt4i.github.io`, mở **Settings → Pages** và chọn **GitHub Actions** ở mục **Build and deployment → Source**.
2. Đẩy các thay đổi lên nhánh `main` hoặc chạy workflow **Publish portfolio to GitHub Pages** từ tab **Actions** trên nhánh `main`.
3. Khi workflow hoàn tất, mở [portfolio trên GitHub Pages](https://0xt4i.github.io/).

Vite dùng `base: '/'`. Workflow cài từ lockfile, build và xuất bản thư mục `dist/`.

## Nội dung và hình ảnh

Thông tin hồ sơ lấy từ `CV_TaiHuuNguyen.pdf`. Bản PDF gốc được lưu riêng ngoài repo này. Ảnh phòng máy do ImageGen tạo cho trang này. Trang lấy ý tưởng về cách dùng chuyển động nhẹ để dẫn vào nội dung từ [portfolio của Moncy Yohannan](https://github.com/MoncyDev/Portfolio-Website).

Phông Manrope dùng giấy phép [SIL Open Font License 1.1](public/manrope-OFL.txt).

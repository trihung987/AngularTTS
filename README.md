# ProjectDemoTTS

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Ghi chú cấu hình build

- Dùng `npm ci` để cài dependencies theo `package-lock.json`, rồi chạy `npm run build`.
- Chạy development bằng `npm start` (http://localhost:4200).
- Chạy bản production sau khi build bằng `npm run serve:ssr:projectDemoTTS` (http://localhost:4000).
- API hiện cấu hình tại `src/environments/environment.ts` và `environment.development.ts`: `http://localhost:8080/api/v1`. Cần backend tương ứng để đăng nhập, tải sự kiện và đặt vé.
- Server routes được đăng ký qua `provideServerRendering(withRoutes(serverRoutes))` trong `app.config.server.ts`. Các trang phụ thuộc phiên đăng nhập trong browser storage dùng `RenderMode.Client`; các route còn lại dùng `RenderMode.Server`, không prerender danh sách ID lúc build. Template gốc hiện chỉ hiển thị router outlet trong trình duyệt; muốn SSR nội dung thực sự cần xử lý riêng template này và các API trình duyệt.
- Production vẫn tối ưu JavaScript/CSS. Font Inter được tải từ `index.html`; tắt font inlining để build không phải tải Google Fonts và không tính CSS font vào giới hạn style của component. Trình duyệt vẫn cần mạng để tải font/icon CDN.
- Budget hiện tại: initial bundle cảnh báo ở 1.5 MB, lỗi ở 2 MB; CSS component cảnh báo ở 16 kB, lỗi ở 20 kB. Đây là điều chỉnh ngưỡng theo kích thước hiện có, không phải tối ưu giảm dung lượng bundle.
- Cảnh báo CommonJS của `qrcode` từ `angularx-qrcode` không chặn build và được giữ để theo dõi.

## Deploy Cloudflare Workers (static SPA)

- Build command trong Cloudflare: `npm run build`.
- Deploy command: `npx wrangler deploy`.
- Root directory: thư mục chứa `package.json`, `angular.json` và `wrangler.jsonc`.
- `assets.directory` là `./dist/projectDemoTTS/browser`; tên Worker `angulartts` không quyết định tên thư mục Angular build.
- `npm run build` tự chạy `postbuild` để sao chép `index.csr.html` thành `index.html`, phục vụ SPA fallback khi truy cập trực tiếp các URL con. Nếu gọi trực tiếp `ng build`, cần chạy thêm `node scripts/prepare-cloudflare.mjs`.
- Cấu hình này chỉ deploy frontend tĩnh, không chạy Express SSR trong `dist/projectDemoTTS/server`.
- Trước khi dùng online, cập nhật `apiBaseUrl` production sang URL HTTPS của backend đã deploy và cấu hình CORS tương ứng; `localhost:8080` chỉ dùng cho phát triển trên máy cá nhân.

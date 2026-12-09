# Ma Sói — Ultimate Werewolf Deluxe Edition (Chia Bài Offline)

Ứng dụng web Mobile First hỗ trợ chia bài cho trò chơi **Ma Sói Ultimate Werewolf Deluxe Edition** trong các buổi chơi board game trực tiếp trên cùng một điện thoại.

## Tính năng chính

- **Thiết lập bộ bài**: Chọn vai trò với ảnh thẻ bài thật, xem số lượng theo từng phe (`Phe Dân Làng`, `Phe Ma Sói`, `Đổi Phe`, `Phe Thứ 3`), tìm kiếm tiếng Việt/tiếng Anh (không phân biệt dấu), lọc theo phe, xóa lựa chọn và tự động lưu cấu hình thiết lập gần nhất vào `localStorage`.
- **Quy tắc số lượng chuẩn xác**:
  - `Dân Làng` (`villager`) và `Ma Sói` (`werewolf`): không giới hạn số lượng tối đa riêng.
  - Tất cả 38 nhân vật còn lại (bao gồm biến thể Sói như `Sói Con`, `Sói Đại Ca`, `Sói Tuyết`, `Nanh Sói`, `Sói Ăn Chay`, `Chó Sói`, `Sói Cô Đơn`...): tối đa `1` thẻ.
- **Xáo bài Fisher–Yates**: Xáo bài ngẫu nhiên đồng đều, giữ nguyên số lượng thẻ, mỗi lá có `instanceId` riêng.
- **Chia bài bảo mật 4 trạng thái**:
  - **Chưa xem bài**: Chỉ hiển thị mặt sau lá bài, không render thông tin vai trò vào DOM.
  - **Đang xem bài**: Hiển thị ảnh thẻ bài thật (`object-fit: contain`), tên tiếng Việt, tên tiếng Anh, phe, năng lực và lưu ý.
  - **Đã ẩn bài**: Ẩn hoàn toàn vai trò khỏi DOM; hỗ trợ **Xem lại thẻ bài** hoặc **Chuyển người chơi tiếp theo** (luôn bắt đầu ở trạng thái úp bài, không cho quay lại người trước).
  - **Hoàn thành**: Hiển thị tổng số người đã nhận bài (không lộ danh sách phân phối), cho phép **Chơi ván mới** hoặc **Quay về thiết lập**.
  - Tự động ẩn thẻ bài đang mở khi chuyển tab hoặc đưa trình duyệt xuống nền.
- **Thư viện 40 nhân vật**: Lưới thẻ bài responsive với ảnh thật, lazy loading, tìm kiếm, lọc theo phe và modal chi tiết (tự động khóa trong lúc đang chia bài).
- **Hỗ trợ Offline (PWA)**: Toàn bộ ảnh thẻ bài, font `Inter` và mã nguồn được đóng gói nội bộ cùng Service Worker (`vite-plugin-pwa`).

## Cấu trúc mã nguồn

```text
src/
  assets/cards/           # 40 ảnh thẻ bài PNG từ Ultimate Werewolf Deluxe Edition
  components/             # UI components tái sử dụng (CardImage, RoleCard, CardBack, ...)
  data/roles.ts           # Nguồn dữ liệu tập trung 40 nhân vật
  features/
    offline/
      setup/              # Màn hình thiết lập bộ bài
      dealing/            # Màn hình chia bài 3 trạng thái
      completed/          # Màn hình hoàn tất chia bài
    library/              # Thư viện tra cứu bộ thẻ bài
  hooks/useOfflineGame.ts # React hook kết nối GameService + bảo vệ ẩn bài khi background
  services/game/
    gameService.ts        # Interface chung để dễ mở rộng OnlineGameService (Supabase)
    offlineGameService.ts # Logic chia bài offline trong bộ nhớ
  styles/                 # Design tokens & global CSS (Mobile First)
  types/                  # TypeScript types cho Role & Game state
  utils/                  # Fisher-Yates shuffle, validation, localStorage, text search
```

## Cài đặt & chạy local

Yêu cầu Node.js >= 18 và npm.

```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy server development
npm run dev

# 3. Chạy unit test & UI integration test
npm test

# 4. Build production (kiểm tra TypeScript + Vite + PWA)
npm run build

# 5. Xem trước bản build production ở local
npm run preview
```

## Deploy Static Website

Ứng dụng build ra thư mục `dist/` hoàn toàn tĩnh, không cần backend.

### Vercel / Cloudflare Pages

- **Build command**: `npm run build`
- **Output directory**: `dist`

### GitHub Pages

Mặc định `vite.config.ts` dùng `base: './'` (tương thích cả root domain lẫn subpath). Nếu muốn đặt `base` tường minh theo tên repository trên GitHub Pages, thiết lập biến môi trường `VITE_BASE_PATH`:

```bash
VITE_BASE_PATH=/ten-repo/ npm run build
```

Sau đó deploy thư mục `dist/` lên nhánh `gh-pages` hoặc dùng GitHub Actions.

## Hướng dẫn bổ sung nhân vật mới

1. Thêm file ảnh thẻ bài (PNG/WebP/JPG giữ nguyên tỷ lệ gốc) vào `src/assets/cards/`.
2. Import ảnh đó trong `src/data/roles.ts`.
3. Thêm một object mới vào mảng `ROLES` theo đúng interface `Role`:
   - `id`: chuỗi định danh duy nhất (dạng `kebab-case`).
   - `name`: tên tiếng Việt.
   - `englishName`: tên tiếng Anh trên thẻ bài.
   - `faction`: một trong `'Phe Dân Làng' | 'Phe Ma Sói' | 'Đổi Phe' | 'Phe Thứ 3'`.
   - `image`: biến import ảnh từ `src/assets/cards/`.
   - `description`, `abilities`, `notes`: mô tả chức năng và lưu ý bằng tiếng Việt.
   - `maxQuantity`: đặt `1` cho tất cả vai trò đặc biệt (chỉ `villager` và `werewolf` để `null`).
4. Chạy `npm test` và `npm run build` để kiểm tra lại bộ quy tắc và đóng gói PWA.

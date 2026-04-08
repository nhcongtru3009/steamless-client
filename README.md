# Screeps Local Client

Hướng dẫn thiết lập client cho game Screeps với server local tự chạy.

## Yêu cầu

- Node.js (phiên bản 16 trở lên)
- npm hoặc yarn
- Server Screeps local đang chạy (có thể dùng `screeps` package)

## Cài đặt

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Build code TypeScript

```bash
npm run build
```

Hoặc chế độ watch (tự động build khi có thay đổi):

```bash
npm run watch
```

### 3. Bundle code (tuỳ chọn)

```bash
npm run rollup
```

File output sẽ là `main.js` trong thư mục gốc.

## Cấu trúc project

```
/workspace
├── src/
│   ├── config.ts      # Cấu hình kết nối server
│   └── main.ts        # Code chính của game loop
├── dist/              # Code TypeScript đã compile
├── main.js            # File bundle cuối cùng (sau khi rollup)
├── package.json
├── tsconfig.json
└── rollup.config.js
```

## Cách sử dụng với Screeps Local Server

### Option 1: Sử dụng Steam version

1. Mở game Screeps trên Steam
2. Vào Settings → Private Server
3. Điền thông tin:
   - Host: `localhost`
   - Port: `21025`
4. Copy file `main.js` vào folder mod của server

### Option 2: Chạy server local bằng Node.js

Cài đặt server:

```bash
npm install -g screeps
```

Khởi tạo server:

```bash
screeps init
```

Chỉnh sửa config trong `~/.screepsrc`:

```yaml
local:
  host: localhost
  port: 21025
  path: ~/.screeps
  bot: true
```

Chạy server:

```bash
screeps start --local
```

### Option 3: Sử dụng screepsmod-modtools

Đây là cách phổ biến nhất để phát triển local:

```bash
npm install -g screeps screepsmod-modtools
screeps init
```

Sau đó copy file `main.js` vào folder `mods/` của server.

## Logic game cơ bản

Code hiện tại bao gồm:

1. **Harvester Creeps**: Tự động harvest năng lượng từ sources
2. **Transfer Logic**: Chuyển năng lượng từ creeps sang structures (Extensions, Spawns, Towers)
3. **Auto Spawn**: Tự động tạo harvester mới khi cần

## Tuỳ chỉnh

Bạn có thể chỉnh sửa file `src/config.ts` để thay đổi:
- Host kết nối
- Port
- Protocol (http/https)
- Branch name

## Development Tips

1. Sử dụng `npm run watch` để tự động compile khi save file
2. Kiểm tra console trong game để xem log errors
3. Sử dụng `console.log()` trong code để debug
4. Tham khảo [Screeps API Documentation](https://docs.screeps.com/api/)

## Tài liệu tham khảo

- [Screeps Official Docs](https://docs.screeps.com/)
- [Screeps GitHub](https://github.com/screeps/screeps)
- [Screeps Mod Tools](https://github.com/ScreepsMod/screepsmod-modtools)

# Leo lên 550

Trang web học TOEIC cho người mất gốc, mục tiêu 550 điểm. Chạy trên máy mình, không cần mạng, không cần cài gì.

## Repo này có gì

| Mục | Nội dung |
|---|---|
| `index.html`, `css/`, `js/` | Trang học |
| `data/learn.js` | 18 bài nền tảng, 356 từ vựng, 32 cặp từ cùng nghĩa |
| `CAI-VAO-O-D.bat` | Chép trang vào `D:\HocTOEIC550` rồi mở lên |
| `tools/gop-1-file.py` | Gộp cả trang thành một file HTML |
| `NHAT-KY.md` | Quá trình làm trang |

## Repo này KHÔNG có gì

Đề, hình và file nghe là bản quyền của ETS nên không đưa lên đây. Thiếu chúng thì trang báo thiếu dữ liệu. Muốn chạy đủ, chép từ bản đang có trên máy vào đúng chỗ:

- `data/test1.js`, `data/test2.js`, `data/test3.js`
- thư mục `audio/` (`test1.mp3`, `test2.mp3`, `test3.mp3`)
- thư mục `img/`

`.gitignore` đã chặn các mục này để không lỡ tay đẩy lên.

## Dùng thế nào

1. Bấm đúp `index.html`, mở bằng Chrome hoặc Edge.
2. Mỗi ngày bấm nút xanh to nhất.
3. Vào **Cài đặt** để sửa **Ngày thi** và số phút học mỗi ngày.

Tiến độ học lưu trong trình duyệt, không nằm trong repo. Mỗi tuần vào **Cài đặt**, bấm **Tải file lưu** để giữ một bản.

## Gộp thành một file

Cần Python 3 và đủ các file ở mục trên.

```bash
python3 tools/gop-1-file.py
```

Kết quả là `HocTOEIC550.html` ở thư mục gốc.

Điểm trong trang là điểm ước lượng, có thể lệch khoảng 50 điểm so với thi thật.

Phông chữ Be Vietnam Pro, giấy phép OFL (`css/font/LICENSE.txt`).

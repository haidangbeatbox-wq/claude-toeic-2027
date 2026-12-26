# Nhật ký làm trang

## Mục tiêu

- Trang cho người mất gốc, khoảng 150/990, học xong 3 test thì nhắm 550.
- Dễ nhìn, mở trên máy ở ổ D, không cần mạng.

## 26/12/2026: bản đầu

1. **Lấy dữ liệu.** Đọc đề, đáp án và lời thoại từ PDF. Đối chiếu đáp án đủ 200 câu mỗi test.
2. **Viết phần tiếng Việt.** Dịch và giải thích 600 câu, soạn 18 bài nền tảng và 356 từ.
3. **Cắt phần nghe.** Tìm mốc thời gian từng câu trong file nghe, để bấm là phát đúng câu.
4. **Dựng trang.** Lộ trình từng bước, câu sai làm lại tới khi đúng, ôn cách ngày, thi thử bấm giờ, cổng 550.
5. **Thử.** Chạy đủ 7 Part, thi thử, điện thoại, nền tối, lưu và nạp tiến độ.

Lỗi đã sửa:

- Part 2 của Test 3 bị lệch số câu 7 đến 9.
- Một hình ở Test 2 (câu 62) cắt nhầm chỗ.
- Nạp file lưu xong thì tiến độ lại mất.
- Hình bài đọc Part 6 và 7 bị thu nhỏ, và bị trôi mất khi thi.

## 26/12/2026: gộp một file

- Cả trang nằm trong một file HTML khoảng 70 MB, bấm đúp là chạy.
- File nghe nén nhỏ lại. Đã kiểm tra mốc từng câu không bị lệch.

## 26/12/2026: thêm ngày thi

- Mặc định thi ngày 20/1/2027, mỗi ngày 2 tiếng. Đổi được trong **Cài đặt**.
- Khi còn từ 45 ngày trở xuống, 12 bước khó hoặc tốn giờ chuyển sang "Làm thêm nếu còn giờ".
- Thi thử Test 3 được đặt trước ngày thi 5 ngày, để kịp sửa.
- Trang chính báo hôm nay còn bao nhiêu phút bài mới, và báo khi bị trễ.

## 26/12/2026: học được trên web

- Mở bằng GitHub Pages thì trang báo thiếu đề, vì đề ETS không đưa lên repo công khai.
- Sửa: chọn file `HocTOEIC550.html` một lần, trang nhớ đề trong trình duyệt, lần sau mở là học.

## 26/12/2026: bản riêng tư có sẵn đề

- Thêm `js/rieng.js`: trang riêng tư trên claude.ai có sẵn đề và file nghe, khỏi nạp.
- Tiến độ ở bản đó lưu theo tài khoản, máy tính và điện thoại dùng chung.

## 26/12/2026: nâng mục tiêu lên 600

- Mốc 600 cần khoảng 125 câu đúng: Nghe 65, Đọc 60. Mốc 550 là 118 câu.
- Vạch mức cần có, cổng cuối và bài đầu tính theo mục tiêu. Đổi được trong **Cài đặt**: 550, 600 hoặc 650.

## 26/12/2026: lịch 3 tiếng mỗi ngày

- Mặc định 3 tiếng mỗi ngày: khoảng 45 phút ôn, còn lại là bài mới.
- Từ 3 tiếng trở lên thì học đủ cả phần khó, và thêm một lần thi bấm giờ bằng Test 2.
- Ngày thi thử Test 3 cố định 15/1/2027. Tới ngày là trang mở bài thi, dù bài khác chưa xong.
- Thi thử xong thì sửa câu sai trước, rồi mới học tiếp phần còn lại.

## 26/12/2026: lộ trình bám đề

- Bỏ chặng nền tảng học riêng. Ngày đầu đã làm câu thật của Test 1.
- Part 5 của Test 1 xếp theo dạng: học danh từ xong làm ngay câu 101, 112, 119, rồi mới sang dạng khác.
- Mỗi bài ghi dạng đó nằm ở câu nào trong đề. Mỗi từ vựng kèm câu có từ đó trong đề.
- Test 3 chỉ ghi là có, không cho xem câu, để giữ đề đo điểm thật.
- Bước cũ đã làm vẫn được tính.

## 26/12/2026: làm lại giao diện

- Bỏ hình núi. Trang chính có phiếu trả lời: mỗi ô là một câu trong đề, đúng thì tô đậm, sai thì viền đỏ.
- Việc hôm nay nằm ngay đầu trang. Lộ trình gọn lại, có số phút từng bước.
- Một màu xanh chính, ít viền, chữ vừa phải. Đủ nền sáng, nền tối và điện thoại.

## 26/12/2026: bài tập nhỏ có tiếng

- Bài mẹo Part 1: làm như đề thật nhưng từng câu một. Nhìn hình câu 1 và 2 của Test 1, nghe câu A, B, C, D, chọn đúng hay sai với hình. Đúng hay sai lấy theo đáp án của đề.
- Hai câu đó đã tập trước nên không tính vào điểm ước lượng.
- Đã so đáp án 600 câu với file đáp án: khớp 600/600. Đọc lại câu bài tập nhỏ, sửa 3 câu chưa chuẩn.
- Bài mẹo Part 2: nghe câu hỏi thật, bắt từ đầu tiên.
- Bài khác: câu tiếng Anh có nút nghe.
- Hình tải trước, hiện xong mới đọc. Thi thử cũng chờ đủ hình rồi mới bắt đầu.

## 26/12/2026: dò lại logic lộ trình

Lỗi tìm được và cách sửa:

- 3 ngày đầu dồn 11 bài ngữ pháp, học xong không ôn lại. Nay mỗi ngày nhiều nhất 2 bài, và hỏi lại sau 1, 3, 7 ngày.
- Bị động dạy trước các thì, thêm S dạy ở tận Test 2. Nay: câu, loại từ, danh từ, tính từ, trạng từ, thêm S, thì, đại từ, giới từ, bị động, từ nối, who/which, to V.
- Bài Part 2 chỉ dạy câu có từ để hỏi, mà mỗi đề chỉ khoảng 11 trên 25 câu như vậy. Thêm bài cho 14 câu còn lại, có tiếng thật.
- Có nhiều ngày không nghe hoặc không đọc. Nay từ ngày thứ hai trở đi, ngày học nào cũng có từ vựng, nghe và đọc.
- Thiếu luyện nghe ra từng từ. Thêm "Nghe và điền từ" cho Part 1, Part 2.
- Đọc theo dồn 25 phút một lần. Nay chia nhỏ, hôm sau nghe lại đoạn hôm trước.
- Bài đôi, bài ba (câu 176 đến 200) chuyển sang làm thêm khi mục tiêu dưới 650.
- Từ của Test 3 học sau khi thi thử, để điểm thi thử là điểm thật.
- Câu sai: hôm sau làm lại, 5 đến 7 ngày sau làm lại lần nữa, trang tự rải vào ngày ít câu nhất. Trước đây 4 lần nên dồn đống.
- Hôm sau buổi tập thi bấm giờ chỉ sửa câu sai. Hôm trước buổi thi thử học nhẹ. Hai ngày cuối không có bài mới.
- Sai câu Part 5, 6 dạng nào thì hôm sau hỏi lại bài dạng đó.
- Trang chính ghi đủ việc trong ngày. Trang lộ trình ghi ngày dự kiến, tự dời theo tốc độ học.
- Đã đếm trên 3 đề: đáp án Part 3, 4 đúng thứ tự câu hỏi 69 trên 69 đoạn; câu Who, Where... không lần nào đáp Yes hay No.

Cùng ngày, thêm để tăng cơ hội đạt 600:

- "Nghe lại bài đã làm": trang tự chạy hết các câu nghe đã làm, lần 1 chỉ nghe, lần 2 hiện chữ. Câu ít nghe lại và câu từng sai lên trước. Phút nghe được tính vào giờ học.
- Xong việc trong ngày mà chưa đủ giờ thì trang ghi còn thiếu bao nhiêu phút và đưa việc làm thêm.
- Trang chính ghi phần đang thiếu nhiều câu nhất so với mức cần.

## Cách trang quyết định

- Bài nền tảng: đúng từ 80% mới qua.
- Câu sai: hỏi lại hôm sau, rồi sau 5 đến 7 ngày. Bài đã học: 1, 3 và 7 ngày. Từ vựng: 1, 3, 7, 16 và 35 ngày.
- Điểm ước lượng chỉ tính lần chọn đầu tiên và không xem gợi ý.
- Cổng cuối: Test 3 lần đầu đạt mục tiêu là qua. Thi lại đề cũ thì cần cao hơn 150 điểm, vì đã nhớ một phần.

## Chưa làm

- Chưa thử `CAI-VAO-O-D.bat` trên máy Windows thật.

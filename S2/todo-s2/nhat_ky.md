## Trước khi giao

Câu trả lời thực tế của bạn cùng lớp chưa được xác nhận. Bảng dưới đây ghi nội dung tham khảo.

| Câu hỏi làm rõ | Trả lời tham khảo |
|---|---|
| Thêm vào báo cáo chung hay riêng? | Cuối báo cáo riêng của từng người. |
| Có xét việc đã hoàn thành không? | Chỉ xét việc chưa hoàn thành của đúng người. |
| Không có việc phù hợp thì hiển thị gì? | `Hạn muộn nhất: Không có việc nào` |
| Ngày hạn dùng định dạng nào? | dd/mm, ví dụ 14/12. |
| Có được sửa các dòng cũ không? | Giữ nguyên và chỉ thêm một dòng ở cuối. |

## Yêu cầu

- Mục tiêu: Thêm dòng `Hạn muộn nhất:` vào cuối báo cáo riêng.
- Bối cảnh: Ứng dụng Todo có báo cáo chung và báo cáo riêng. Mỗi việc có người phụ trách, ngày hạn và trạng thái. Một số việc chưa được giao.
- Ràng buộc: Chỉ sửa mã trong `src/report.js`. Giữ nguyên Mã nền, báo cáo chung, các dòng cũ và ba dòng bảng tính đọc. Không sửa test cũ, viết test tự động mới hay thêm thư viện. Dùng JavaScript cơ bản, tên tiếng Anh và thụt lề 2 khoảng trắng. Chỉ commit sau khi duyệt.
- Tiêu chí hoàn thành: Lấy hạn muộn nhất trong tất cả việc chưa xong của đúng người, kể cả việc quá hạn hoặc ngoài ba ngày sắp tới. Hiển thị dd/mm hoặc `Hạn muộn nhất: Không có việc nào`. Cả 4 test phải đạt và báo cáo chung phải khớp `ban_luu.txt`.

Trước khi giao, repo sạch ở commit `73f5642`. Lệnh `npm test` cho 4 test đạt, 0 lỗi. Git Bash so sánh báo cáo chung ngày 11/12/2026 với bản lưu và không thấy khác biệt.

Theo `src/tasks.js`, Nam có T2 và T3 nên lấy 10/12, Bình có T5 hạn 14/12, An có T1 hạn 08/12, Hà có T7 hạn 17/12. Bỏ qua T4 đã xong và T6 chưa giao.

## Bước 1

Codex thực hiện và tự duyệt cả hai bước theo yêu cầu của người dùng, thay cho Claude Code. Hai bước được thực hiện trong cùng một lượt sau khi đổi công cụ.

Các lệnh kiểm tra báo cáo ở mỗi bước (lệnh cuối chạy trong Git Bash)

```bash
node src/app.js 2026-12-11
node src/app.js 2026-12-11 Nam
node src/app.js 2026-12-11 Bình
node src/app.js 2026-12-11 An
node src/app.js 2026-12-11 Hà
node src/app.js 2026-12-11 | diff ban_luu.txt -
```

- Nội dung giao việc: Tìm hạn muộn nhất của việc chưa xong theo người phụ trách. Chưa thay đổi đầu ra.
- Lời báo của Codex: Bước 1 đã thêm hàm `latestDue` vào `src/report.js`. Cả 4 test đều đạt, báo cáo chung khớp bản lưu và bốn báo cáo riêng vẫn giữ nguyên.

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | # tests 4, # pass 4, # fail 0 | Đạt |
| Diff | `git diff` | Chỉ thêm 12 dòng trong src/report.js. Hàm latestDue lọc đúng người và việc chưa xong, so sánh ngày dạng YYYY-MM-DD, trả null nếu không có việc. | Đạt |
| Chạy ứng dụng | 6 lệnh ở bước 1 | Báo cáo riêng giữ nguyên, số việc quá hạn của Nam, Bình, An, Hà lần lượt là 2, 0, 1, 0. Hàm mới chưa được gọi. Báo cáo chung khớp bản lưu, diff không in gì. | Đạt |

Quyết định: Codex tự duyệt theo ủy quyền. Commit `f71cdc1`.

## Bước 2

- Nội dung giao việc: Thêm ngày dạng dd/mm vào cuối báo cáo riêng và xử lý khi không có việc phù hợp.
- Lời báo của Codex: Bước 2 đã thêm dòng cuối vào báo cáo riêng. Cả bốn ngày đều khớp dữ liệu thật.

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | # tests 4, # pass 4, # fail 0 | Đạt |
| Diff | `git diff` | Chỉ thêm 2 dòng trong personalReport để gọi latestDue và hiển thị kết quả bằng dm hoặc thông báo khi không có việc. | Đạt |
| Chạy ứng dụng | 6 lệnh ở bước 1 | Nam 10/12, Bình 14/12, An 08/12, Hà 17/12. Các dòng cũ giữ nguyên. Báo cáo chung khớp bản lưu, diff không in gì. | Đạt |

Kiểm tra thủ công với riêng T4 đã xong, giữ nguyên tệp dữ liệu. Dòng cuối là `Hạn muộn nhất: Không có việc nào`.

```powershell
node -e "const {personalReport}=require('./src/report'); const {tasks}=require('./src/tasks'); console.log(personalReport(tasks.filter(t=>t.id==='T4'), new Date(2026,11,11,17), 'Hà'))"
```

Quyết định: Codex tự duyệt theo ủy quyền. Commit `fda5ac8`.

## Sau khi duyệt

- Kết quả cuối cùng: Báo cáo riêng có thêm một dòng. Báo cáo chung giữ nguyên cả ba dòng bảng tính đọc.
- Số commit trước khi lưu nhật ký: 3, gồm 1 commit gốc và 2 commit tính năng. Commit nhật ký là commit thứ 4.
- Kết quả npm test: 4/4 đạt.
- Trạng thái git status sau khi commit nhật ký: `nothing to commit, working tree clean`.

Số lượt gửi agent thực tế: 4 tin nhắn cho Codex (đề bài, ủy quyền duyệt, câu trả lời tham khảo, đổi công cụ), 0 lượt cho Claude Code.

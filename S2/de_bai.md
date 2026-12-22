## S2. Một việc nhỏ đi đủ bốn bài, cùng Claude Code

- Mức AI: AI-2 (giao việc cho Claude Code bằng tài khoản của bạn; mọi lời báo của agent phải tự kiểm chứng và ghi nhật ký)
- Mức: Sáng tạo (nâng cao, tùy chọn)
- Kiến thức: cả buổi: hỏi trước khi giao, khung bốn phần, chia bước và bản lưu, ba nguồn bằng chứng

**Bối cảnh.** Đọc về giao việc thì dễ; lần đầu tự làm đủ quy trình thì hay bỏ bước. Bạn tự chọn một việc nhỏ cho ứng dụng Todo (khác các việc trong ngân hàng bài này) và giao cho Claude Code.

**Yêu cầu.**

- Trước khi giao: liệt kê câu người mới sẽ hỏi, nhờ một bạn cùng lớp đóng vai chị Linh trả lời; viết yêu cầu theo khung bốn phần (nhãn `Mục tiêu:`, `Bối cảnh:`, `Ràng buộc:`, `Tiêu chí hoàn thành:`); chia 1-2 bước; lưu `ban_luu.txt`.
- Mở Claude Code đúng thư mục `todo-s2`, giao từng bước, tổng cộng tối đa 4 lượt gửi. Sau mỗi bước, kiểm bằng test, diff và chạy ứng dụng (cả lệnh cũ); đạt thì commit.
- Không sửa tệp test cũ; ba dòng bảng tính đọc giữ nguyên.

**Đầu vào.** Trong `S2`, chạy `node tao_repo.js`: được `S2/todo-s2` (1 commit, có `ban_luu.txt`).

**Đầu ra.** Repo `todo-s2`, `git status` sạch, có `nhat_ky.md` trong repo với các mục `## Trước khi giao`, `## Yêu cầu`, `## Bước 1` (thêm `## Bước 2` nếu có), `## Sau khi duyệt`. Mỗi bước ghi lời báo của agent, bằng chứng từng nguồn, quyết định; dòng cuối ghi số lượt gửi. Ví dụ:

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | `# tests 4`, `# fail 0` | Đạt |

**Cách chấm.** Theo bảng tiêu chí bài Sáng tạo; giảng viên chạy thêm bộ kiểm không công bố.

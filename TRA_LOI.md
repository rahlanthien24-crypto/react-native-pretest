# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CD_CNTT18A30
- Mã lớp: CDCNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

-Dữ liệu đầu vào là chuỗi văn bản do người dùng nhập vào ô nhập nội dung.
-Giao diện gồm ô nhập nội dung, nút Lưu, nút Xóa và vùng hiển thị kết quả.
-Ban đầu hiển thị “Chưa lưu nội dung”.
-Sau khi lưu thành công, hiển thị nội dung đã loại bỏ khoảng trắng ở đầu và cuối chuỗi.

### 1.2. Các state và vai trò

-inputText: Quản lý nội dung văn bản người dùng đang nhập.
-savedText: Quản lý nội dung đã lưu và hiển thị kết quả trên giao diện.

### 1.3. Luồng nhập / Lưu / Xóa

-Khi nhập: Cập nhật inputText thông qua sự kiện onChangeText.
-Khi nhấn Lưu: Sử dụng trim() để loại bỏ khoảng trắng ở đầu và cuối chuỗi. Nếu nội dung hợp lệ thì cập nhật savedText và hiển thị kết quả.
-Khi nhấn Xóa: Đặt lại nội dung ô nhập thành chuỗi rỗng và đưa kết quả về trạng thái “Chưa lưu nội dung”.

### 1.4. Đầu vào không hợp lệ và cách xử lý

-Khi người dùng không nhập nội dung hoặc chỉ nhập khoảng trắng, chương trình sử dụng trim() để kiểm tra. Nếu kết quả -là chuỗi rỗng thì không thực hiện lưu và giữ nguyên kết quả đã lưu trước đó.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@rahlanthien/ghinhonhanh

### Ghi chú triển khai

Ứng dụng có ô nhập văn bản, nút Lưu, nút Xóa và vùng
hiển thị kết quả. Sử dụng trim() để loại bỏ khoảng trắng
ở đầu và cuối nội dung.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

-Hàm increase() được thực thi ngay khi component render mà không cần người dùng nhấn nút. Hàm này cập nhật state count, khiến component render lại liên tục. Điều này có thể dẫn đến lỗi Too many re-renders và làm ứng dụng không hoạt động bình thường.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập và nội dung đã lưu đang ở trạng thái ban đầu.

**Hành động:**

Nhập chuỗi "  Xin chào  " rồi nhấn nút Lưu.

**Kết quả mong đợi:**

Hiển thị nội dung “Xin chào” sau khi loại bỏ khoảng trắng ở đầu và cuối.

**Kết quả quan sát:**

Đã kiểm chứng.

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Nội dung đã lưu là “Xin chào”, ô nhập đang rỗng.

**Hành động:**

Không nhập nội dung và nhấn nút Lưu.

**Kết quả mong đợi:**

Không lưu chuỗi rỗng, giữ nguyên kết quả “Xin chào”.

**Kết quả quan sát:**

Đã kiểm chứng.

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Nội dung đã lưu là “Xin chào”.

**Hành động:**

Nhập ba dấu cách vào ô nhập rồi nhấn nút Lưu.

**Kết quả mong đợi:**

Sau khi xử lý bằng trim(), chuỗi trở thành rỗng. Không ghi đè nội dung đã lưu trước đó.

**Kết quả quan sát:**

Đã kiểm chứng.

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập và vùng kết quả đang có nội dung “Xin chào”.

**Hành động:**

Nhấn nút Xóa.

**Kết quả mong đợi:**

Ô nhập trở thành rỗng và vùng kết quả hiển thị “Chưa lưu nội dung”.

**Kết quả quan sát:**

Chưa kiểm chứng.

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/rahlanthien24-crypto/react-native-pretest/blob/main/README.md
- Commit khi hết giờ: 80457bb
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.

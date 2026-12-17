/**
 * BỘ ĐỒNG BỘ TOÀN DIỆN VÀ TỰ ĐỘNG CHỮA LÀNH ĐA NỀN TẢNG (PHIÊN BẢN TUYỆT ĐỐI V6)
 * Chạy đồng bộ tức thì trên: Cốc Cốc, Chrome, Safari, Edge, Android & iOS Mobile
 * Tự động loại bỏ triệt để mọi bản nháp cũ, lỗi dính chữ của TOÀN BỘ CÁC BÀI TỬ VI & XÔNG ĐẤT.
 */
(function() {
  'use strict';

  var BAN_CAP_NHAT_ID = "20261018_MASTER_FINAL_CROSS_PLATFORM_V6";

  // Dữ liệu chuẩn vật lý tuyệt đối của các bài viết trọng điểm
  var MASTER_CLEAN = {
  "tuvi-12-con-giap-dau-nam": {
    "tieuDe": "TỬ VI 2026",
    "chuyenMuc": "Tử Vi 2026",
    "tacGia": "Thầy Duy Tâm Phúc",
    "ngayDang": "15/09/2026",
    "hinhAnh": "Ảnh Bài Viết Khung 16-9/Tử Vi 2026.png",
    "tomTat": "Xem tử vi đầu năm là phong tục tập quán lâu đời của người Việt, diễn ra vào dịp Tết đến xuân về. Đây là lúc nhiều người tìm hiểu về vận trình của năm mới dựa trên hệ thống lịch pháp và ngũ hành...",
    "noiDung": "<p>Xem Tử Vi Đầu Năm: Ý Nghĩa, Trọng Tâm Và Góc Nhìn Thực Tế</p>\n<h3>1. Khái Niệm Xem Tử Vi Đầu Năm</h3>\n<p>Xem tử vi đầu năm là phong tục tập quán lâu đời của người Việt, diễn ra vào dịp Tết đến xuân về. Đây là lúc nhiều người tìm hiểu về vận trình của năm mới (tính theo Âm lịch hoặc Can Chi năm đó) dựa trên hệ thống lịch pháp, ngũ hành và lá số cá nhân nhằm định hướng tinh thần cho chặng đường sắp tới.</p>\n<h3>2. Ý Nghĩa Văn Hóa Và Tinh Thần</h3>\n<p>Việc xem tử vi đầu năm không chỉ đáp ứng nhu cầu chiêm nghiệm mà còn mang ý nghĩa chuẩn bị tâm lý. Nhìn trước những xu hướng có thể xảy ra giúp con người chủ động hơn trong cuộc sống, biết nắm bắt cơ hội khi thuận lợi và cẩn trọng hơn khi đối mặt với thử thách.</p>\n<h3>3. Các Phương Diện Trọng Tâm Cần Hướng Tới</h3>\n<p>Công danh và sự nghiệp: Định hướng lập kế hoạch, thời điểm khởi động dự án mới hoặc củng cố vị thế hiện tại.</p>\n<p>Tài chính và đầu tư: Nhận diện dòng tiền, quản lý ngân sách năm và thận trọng trước các quyết định kinh tế lớn.</p>\n<p>Tình duyên và gia đạo: Xây dựng sự thấu hiểu, gắn kết các thành viên trong gia đình và vun đắp các mối quan hệ xã hội.</p>\n<p>Sức khỏe và tinh thần: Nhắc nhở bản thân duy trì lối sống điều độ, tập luyện thể thao và quản lý căng thẳng hiệu quả.</p>\n<h3>4. Cách Tiếp Nhận Tử Vi Đầu Năm Tỉnh Táo</h3>\n<p>Tránh tâm lý hoang mang: Mọi lời đoán định về vận hạn chỉ mang tính tham khảo văn hóa, tuyệt đối không phải định mệnh bất biến hay sự thật chắc chắn xảy ra.</p>\n<p>Không lệ thuộc vào mê tín: Tránh sa đà vào các dịch vụ giải hạn, cúng giải hạn tốn kém hay tin vào những lời phán truyền tiêu cực gây hoang mang cho bản thân và gia đình.</p>\n<p>Chuyển hóa thành hành động tích cực: Biến những lời khuyên thận trọng thành động lực để rèn giũa bản thân, sống có trách nhiệm và chuẩn bị kỹ lưỡng hơn trong công việc.</p>\n<h3>5. Góc Nhìn Thực Tiễn Trong Đời Sống Hiện Đại</h3>\n<p>Tử vi đầu năm nên được xem như một nét đẹp văn hóa tinh thần mang tính chiêm nghiệm. Thành công, hạnh phúc và sự bình an trong năm mới không nằm ở những quẻ bói hay lời dự đoán, mà được quyết định bởi chính năng lực, tư duy, đạo đức, kế hoạch khoa học và sự nỗ lực không ngừng nghỉ của mỗi cá nhân.</p>"
  },
  "xong-dat-dau-nam-dai-cat": {
    "tieuDe": "XÔNG ĐẤT ĐẦU NĂM",
    "chuyenMuc": "Xông Đất Đầu Năm 2026",
    "tacGia": "Thầy Duy Tâm Phúc",
    "ngayDang": "15/09/2026",
    "hinhAnh": "Ảnh Bài Viết Khung 16-9/Xông Đất Đầu Năm 2026.png",
    "tomTat": "Xông đất (hay xông nhà) là phong tục truyền thống lâu đời của người Việt vào thời điểm giao thừa hoặc sáng mùng Một Tết. Người đầu tiên bước vào cửa nhà mang theo lời chúc phúc và may mắn cho cả năm...",
    "noiDung": "<h3>1. Khái Niệm Xông Đất Đầu Năm</h3>\n<p>Xông đất (hay xông nhà) là phong tục truyền thống lâu đời của người Việt vào thời điểm giao thừa hoặc sáng mùng Một Tết. Người đầu tiên bước vào cửa nhà mang theo lời chúc phúc, xông đất được tin là sẽ mở đầu cho vận khí, tài lộc và sự bình an của gia đình trong suốt cả năm mới.</p>\n<h3>2. Ý Nghĩa Văn Hóa Và Tinh Thần</h3>\n<p>Nghi thức này thể hiện mong ước tốt đẹp về một năm mới mưa thuận gió hòa, công việc hanh thông và gia đạo hưng thịnh. Xông đất không chỉ là niềm tin tâm linh mà còn là dịp để gia đình đón chào người thân, bạn bè xông xáo, vui vẻ, mang lại bầu không khí ấm áp và tràn đầy năng lượng tích cực cho ngày đầu xuân.</p>\n<h3>3. Tiêu Chí Truyền Thống Khi Chọn Người Xông Đất</h3>\n<p>Tuổi tác và Can Chi: Tránh các tuổi xung, khắc, hình, hại với gia chủ; ưu tiên các tuổi hợp (Tam hợp, Lục hợp) hoặc có thiên can địa chi tương sinh.</p>\n<p>Đạo đức và gia phong: Chọn người có tính cách hiền hòa, vui vẻ, thành đạt, gia đình hạnh phúc, sức khỏe tốt và lối sống chuẩn mực, tử tế.</p>\n<p>Sự hòa hợp: Người được mời thường là người có vía tốt, xởi lởi và mang lại cảm giác may mắn, tin cậy cho gia chủ.</p>\n<h3>4. Những Lưu Ý Thực Tế Khi Tổ Chức Xông Đất</h3>\n<p>Chủ động và linh hoạt: Không nên quá câu nệ hay áp lực nếu người được nhờ không đến đúng giờ. Điều quan trọng là sự hoan hỉ và chân thành.</p>\n<p>Tránh mê tín cực đoan: Không nên tin vào những lời phán đoán cực đoan cho rằng chọn sai người xông đất sẽ gây tai họa suốt năm.</p>\n<p>Tự xông nhà: Nếu gia đình không nhờ được người xông đất phù hợp, gia chủ hoàn toàn có thể tự mình bước ra ngoài rồi bước vào nhà đầu năm với tâm thế vui tươi, phấn khởi.</p>\n<h3>5. Góc Nhìn Hiện Đại Về Xông Đất</h3>\n<p>Trong đời sống hiện đại, phong tục xông đất nên được nhìn nhận như một nét đẹp văn hóa truyền thống cần giữ gìn nhưng với tinh thần cởi mở, nhẹ nhàng. Vận may và sự thành công trong năm mới không phụ thuộc vào người bước chân vào nhà đầu tiên, mà được quyết định bởi chính thái độ sống tích cực, sự nỗ lực, kế hoạch khoa học và tình cảm gắn kết của các thành viên trong gia đình.</p>"
  },
  "tuvi-ngay-12-con-giap": {
    "tieuDe": "TỬ VI HÀNG NGÀY",
    "chuyenMuc": "Xem tử vi hàng ngày",
    "tacGia": "Thầy Duy Tâm Phúc",
    "ngayDang": "15/09/2026",
    "hinhAnh": "Ảnh Bài Viết Khung 16-9/Xem Tử Vi Hàng Ngày.jpeg",
    "tomTat": "Khái niệm tử vi hằng ngày theo Lục Thập Hoa Giáp là phương pháp tham khảo vận trình ngày dựa trên 60 tổ hợp Thiên Can và Địa Chi, giúp định hướng công việc và ứng xử hài hòa trong cuộc sống...",
    "noiDung": "<h3>1. Khái Niệm Tử Vi Hằng Ngày Theo Lục Thập Hoa Giáp</h3>\n<p>Là phương pháp tham khảo vận trình ngày dựa trên 60 tổ hợp Thiên Can và Địa Chi. Cần phân biệt rõ hình thức này với việc lập lá số Tử Vi Đẩu Số cá nhân để người đọc hiểu đúng bản chất lịch pháp truyền thống.</p>\n<h3>2. Nguyên Lý Thiên Can, Địa Chi Và Ngũ Hành</h3>\n<p>Thiên Can (10 can) và Địa Chi (12 chi) mang ngũ hành âm dương riêng biệt. Quan hệ sinh khắc (Mộc, Hỏa, Thổ, Kim, Thủy) là cơ sở phân tích, nhưng cần xét tổng hòa nhiều yếu tố thay vì đánh giá phiến diện một chi tiết.</p>\n<h3>3. Ý Nghĩa Của Sáu Mươi Hoa Giáp Trong Việc Xem Ngày</h3>\n<p>Chu kỳ 60 Can Chi (từ Giáp Tý đến Quý Hợi) được dùng xác định ngày tháng năm. Ví dụ như ngày Giáp Tý hay Bính Dần mang tính biểu tượng, là góc nhìn tham khảo văn hóa chứ không quyết định tuyệt đối kết quả thực tế.</p>\n<h3>4. Các Nội Dung Cần Luận Khi Xem Tử Vi Hằng Ngày</h3>\n<p>Công danh, tài lộc: Định hướng tổ chức công việc và thận trọng tài chính.</p>\n<p>Tình duyên, gia đạo: Khuyến khích sự thấu hiểu, ứng xử hòa hợp.</p>\n<p>Xuất hành, sức khỏe: Ưu tiên an toàn giao thông, thời tiết và lối sống điều độ; không dùng Can Chi để chẩn đoán bệnh tật.</p>\n<h3>5. Cách Kết Hợp Lục Thập Hoa Giáp Với Tuổi Của Người Xem</h3>\n<p>Kết hợp Can Chi ngày với năm sinh âm lịch qua các mối quan hệ hợp, xung, hình, hại. Đây chỉ là phương pháp tham khảo truyền thống, không đồng nhất với việc luận vận hạn cá nhân chuyên sâu.</p>\n<h3>6. Cách Xác Định Ngày Tốt Và Ngày Cần Thận Trọng</h3>\n<p>Việc đánh giá ngày cần kết hợp trực ngày, sao tốt xấu và mục đích công việc cụ thể. Tránh gán nhãn tốt xấu cực đoan chỉ dựa trên một vài yếu tố đơn lẻ.</p>\n<h3>7. Ý Nghĩa Trong Đời Sống</h3>\n<p>Là di sản văn hóa phương Đông giúp chiêm nghiệm thời gian. Người đọc nên giữ thái độ tỉnh táo, kết hợp giữa truyền thống và lý trí thực tế, tránh lệ thuộc vào các dự đoán mang tính mê tín.</p>"
  },
  "tuvi-tuan-chuyen-bien-tai-loc": {
    "tieuDe": "XEM TỬ VI THEO TUẦN",
    "chuyenMuc": "Xem tử vi hàng tuần",
    "tacGia": "Thầy Duy Tâm Phúc",
    "ngayDang": "14/09/2026",
    "hinhAnh": "Ảnh Bài Viết Khung 16-9/Xem Tử Vi Theo Tuần.png",
    "tomTat": "Xem vận trình hằng tuần giúp con người bao quát toàn bộ tiến độ trong bảy ngày. Phương pháp dựa trên sự dịch chuyển của hệ thống Can Chi, đóng vai trò như bản đồ thời gian chủ động...",
    "noiDung": "<h3>1. Góc Nhìn Tổng Quan Về Chu Kỳ Tuần</h3>\n<p>Khác với nhịp hằng ngày, việc xem vận trình hằng tuần giúp con người bao quát toàn bộ tiến độ trong bảy ngày. Phương pháp này dựa trên sự dịch chuyển của hệ thống Can Chi, đóng vai trò như một bản đồ thời gian giúp sắp xếp công việc và tinh thần một cách chủ động.</p>\n<h3>2. Nguyên Lý Vận Động Và Chiêm Nghiệm</h3>\n<p>Sự tiếp nối của các ngày trong tuần mang theo các tầng ý nghĩa ngũ hành và biểu tượng lịch pháp. Đây là lăng kính văn hóa giúp chúng ta chiêm nghiệm về quy luật biến đổi động tĩnh, hoàn toàn không phải là yếu tố định đoạt trước kết quả thực tế.</p>\n<h3>3. Phân Bổ Thời Gian Và Mục Tiêu Trọng Tâm</h3>\n<p>Xem tuần là dịp để thiết lập thứ tự ưu tiên: dồn sức cho các nhiệm vụ quan trọng ở giai đoạn đầu, duy trì nhịp độ ở giữa tuần và dành thời gian tổng kết, thả lỏng vào những ngày cuối tuần nhằm tránh tình trạng quá tải.</p>\n<h3>4. Cân Bằng Các Phương Diện Đời Sống</h3>\n<p>Công việc: Tập trung giải quyết dứt điểm các dự án ngắn hạn và thúc đẩy hiệu suất phối hợp nhóm.</p>\n<p>Tài chính: Kiểm soát chặt chẽ các khoản chi tiêu vặt phát sinh trong tuần và quản lý dòng tiền cá nhân.</p>\n<p>Tinh thần và gia đạo: Dành không gian vun đắp tình cảm thân tộc, nghỉ ngơi điều độ để tái tạo năng lượng sống.</p>\n<h3>5. Kết Hợp Hoàn Cảnh Thực Tế Cá Nhân</h3>\n<p>Mọi dữ liệu Can Chi của tuần chỉ mang tính định hướng chung. Hiệu quả công việc và sự bình an thực tế vẫn phụ thuộc vào năng lực tổ chức, kinh nghiệm và quyết định lý trí của chính bạn trong từng tình huống cụ thể.</p>\n<h3>6. Giá Trị Thực Tiễn Trong Thời Đại Mới</h3>\n<p>Việc tham khảo tử vi tuần nên được xem là một công cụ hỗ trợ tư duy quản lý thời gian. Giữ vững thái độ tỉnh táo, sống có trách nhiệm và hòa hợp giữa truyền thống với thực tế sẽ giúp bạn luôn làm chủ được cuộc sống của mình.</p>"
  },
  "tuvi-thang-nguyet-lenh": {
    "tieuDe": "XEM TỬ VI THEO THÁNG",
    "chuyenMuc": "Xem tử vi hàng tháng",
    "tacGia": "Thầy Duy Tâm Phúc",
    "ngayDang": "10/09/2026",
    "hinhAnh": "Ảnh Bài Viết Khung 16-9/Xem Tử Vi Theo Tháng.jpeg",
    "tomTat": "Tử vi theo tháng của Lục Thập Hoa Giáp là phương pháp tham khảo vận trình tháng dựa trên 60 tổ hợp Can Chi theo tiết khí, giúp định hướng chu kỳ công việc, tài chính và đời sống...",
    "noiDung": "<h3>1. Khái Niệm Tử Vi Theo Tháng Của Lục Thập Hoa Giáp</h3>\n<p>Là phương pháp tham khảo vận trình tháng dựa trên 60 tổ hợp Can Chi. Cần phân biệt rõ tháng lịch âm thông thường với tháng Can Chi theo tiết khí, cũng như tách biệt khỏi hệ thống Tử Vi Đẩu Số cá nhân.</p>\n<h3>2. Nguyên Lý Thiên Can, Địa Chi Và Ngũ Hành Theo Tháng</h3>\n<p>Dựa trên sự kết hợp của 10 Thiên Can, 12 Địa Chi và quy luật ngũ hành sinh khắc. Các yếu tố này chỉ mang tính tham khảo truyền thống, tránh áp đặt phán đoán tốt xấu cực đoan.</p>\n<h3>3. Khởi Đầu Và Định Hướng Các Chu Kỳ</h3>\n<p>Mỗi chu kỳ thời gian đều bắt đầu từ việc lập kế hoạch công việc, cân đối lại tài chính, vun đắp tình cảm gia đình và đặt ra các mục tiêu rõ ràng cho giai đoạn mới với tinh thần chủ động.</p>\n<h3>4. Củng Cố Nền Tảng Và Phát Triển</h3>\n<p>Giai đoạn đưa kế hoạch vào thực tế, tập trung củng cố tiến độ công việc, kiểm soát chi phí sinh hoạt, thắt chặt các mối quan hệ hợp tác và mở rộng tri thức, năng lực cá nhân.</p>\n<h3>5. Điều Chỉnh, Hoàn Thiện Và Kiểm Soát</h3>\n<p>Rà soát lại tiến độ, xử lý dứt điểm các tồn đọng, phân bổ thời gian hợp lý, duy trì kỷ luật tài chính chặt chẽ và giữ sự cân bằng giữa công việc với đời sống gia đình.</p>\n<h3>6. Sơ Kết, Đánh Giá Và Hướng Nội</h3>\n<p>Các mốc trong năm là thời điểm tổng kết kết quả đã đạt được, đánh giá lại nguồn lực sẵn có, duy trì sự thận trọng, bảo toàn tài lực và giữ tâm thế bình tĩnh trước mọi biến động.</p>\n<h3>7. Thu Hoạch, Tổng Kết Và Đón Chu Kỳ Mới</h3>\n<p>Khép lại các mục tiêu còn dang dở, lập ngân sách tài chính chu đáo, sum họp gia đình và chuẩn bị nền tảng vững chắc để bước sang chu kỳ tiếp theo với tâm thế chủ động.</p>\n<h3>8. Cách Luận Tử Vi Theo Tháng Bằng Lục Thập Hoa Giáp</h3>\n<p>Tuân thủ quy trình các bước: xác định lịch, tìm Can Chi tháng, xét nạp âm, đối chiếu ngũ hành, xác định đối tượng và triển khai chi tiết các phương diện cuộc sống.</p>\n<p>Kết Luận: Tử vi theo tháng là di sản văn hóa mang tính tham khảo. Mọi quyết định thực tế về công việc, tài chính và đời sống luôn đòi hỏi sự nỗ lực, lý trí và năng lực tự chủ của mỗi người.</p>"
  },
  "tuvi-van-han-dai-van-tieu-han": {
    "tieuDe": "XEM VẬN HẠN TỬ VI",
    "chuyenMuc": "Xem vận hạn tử vi",
    "tacGia": "Thầy Duy Tâm Phúc",
    "ngayDang": "05/09/2026",
    "hinhAnh": "Ảnh Bài Viết Khung 16-9/Xem Vận Hạn Tử Vi.png",
    "tomTat": "Xem vận hạn tử vi theo năm, đại vận 10 năm và tiểu vận giúp nhận diện thời cơ, chuẩn bị tâm thế vững vàng trước những bước ngoặt trong công danh, tài chính và sức khỏe...",
    "noiDung": "<h3>1. Khái Niệm Xem Vận Hạn Tử Vi</h3>\n<p>Xem vận hạn tử vi là phương pháp dự đoán sự biến chuyển của cuộc đời trong một khoảng thời gian nhất định (như theo năm, theo giai đoạn) dựa trên lá số cá nhân. Trong văn hóa phương Đông, hệ thống này sử dụng giờ, ngày, tháng, năm sinh kết hợp với các chòm sao và cung vị để luận giải các phương diện như công danh, tài lộc, tình duyên và sức khỏe.</p>\n<h3>2. Bản Chất Và Giá Trị Tham Khảo Của Vận Hạn</h3>\n<p>Vận hạn theo quan niệm truyền thống phản ánh quy luật thịnh suy, chu kỳ biến động của tự nhiên tác động lên con người. Tuy nhiên, các dự báo này chỉ mang tính chất định hướng và chiêm nghiệm văn hóa. Chúng không phải là định mệnh bất biến, mà là tấm gương phản chiếu để mỗi người chủ động chuẩn bị tâm thế trước những thử thách hoặc cơ hội sắp tới.</p>\n<h3>3. Các Phương Diện Trọng Tâm Khi Luận Giải</h3>\n<p>Công danh và sự nghiệp: Đánh giá xu hướng thăng tiến, thời điểm thuận lợi để khởi nghiệp hoặc mở rộng quy mô, cũng như những rủi ro cần phòng tránh trong công việc.</p>\n<p>Tài chính và đầu tư: Xem xét dòng tiền, khả năng tích lũy tài sản và mức độ an toàn trước các quyết định kinh tế lớn.</p>\n<p>Tình duyên và gia đạo: Phân tích sự hòa hợp trong các mối quan hệ tình cảm, gia đình và cách giữ gìn sự gắn kết, bình yên trong nhà.</p>\n<p>Sức khỏe và tinh thần: Nhận diện các giai đoạn dễ mệt mỏi, căng thẳng để kịp thời điều chỉnh lối sống, nghỉ ngơi điều độ và chăm sóc bản thân.</p>\n<h3>4. Cách Tiếp Đón Vận Hạn Một Cách Tích Cực</h3>\n<p>Khi gặp năm hạn hoặc giai đoạn thử thách, điều quan trọng là giữ tâm lý bình tĩnh, vững vàng thay vì lo lắng hay hoang mang thái quá. Vận hạn xấu là cơ hội để rèn luyện ý chí, củng cố nội lực, kiểm tra lại các kế hoạch dài hạn và sống cẩn trọng hơn trong từng lời ăn tiếng nói cũng như hành động.</p>\n<h3>5. Kết Hợp Giữa Tử Vi Và Lý Trí Thực Tế</h3>\n<p>Mọi dự đoán về vận hạn chỉ có giá trị tham khảo khi được soi chiếu qua lăng kính thực tế. Năng lực cá nhân, đạo đức, tri thức, kế hoạch khoa học và những nỗ lực không ngừng nghỉ trong đời sống hằng ngày mới là yếu tố cốt lõi quyết định thành công, hạnh phúc và sự bình an của mỗi người.</p>"
  }
}
;

  // Hàm tự động chuẩn hóa từng bài viết
  function chuanHoaItem(item) {
    if (!item || typeof item !== 'object') return item;

    // Sửa lỗi chính tả
    ['tieuDe', 'chuyenMuc', 'tomTat', 'noiDung'].forEach(function(f) {
      if (typeof item[f] === 'string' && item[f].indexOf("Đấu Năm") !== -1) {
        item[f] = item[f].replace(/Đấu Năm/g, "Đầu Năm");
      }
    });

    // Nếu bài viết nằm trong danh mục trọng điểm (Tử Vi, Xông Đất, Tử Vi Ngày, Tuần, Tháng, Vận Hạn)
    // Ép buộc đồng bộ tuyệt đối sang bản chuẩn sạch đẹp
    var master = MASTER_CLEAN[item.id];
    if (master) {
      item.tieuDe = master.tieuDe;
      item.chuyenMuc = master.chuyenMuc;
      item.tacGia = master.tacGia || "Thầy Duy Tâm Phúc";
      item.ngayDang = master.ngayDang || "15/09/2026";
      item.hinhAnh = master.hinhAnh;
      item.tomTat = master.tomTat;
      item.noiDung = master.noiDung;
      item.updatedAt = 1799999999999;
    }
    return item;
  }

  function isCleanUserEdited(item) {
    if (!item || typeof item !== 'object') return false;
    var hasUserEditFlag = item._userEdited === true ||
      (Number(item.updatedAt) && Number(item.updatedAt) !== 1799999999999 && Number(item.updatedAt) >= 1796000000000);
    if (!hasUserEditFlag) return false;
    var raw = JSON.stringify(item);
    if (raw.indexOf("KhÃ¡i") !== -1 || raw.indexOf("XÃ´ng") !== -1 || raw.indexOf("Ã ") !== -1 || raw.indexOf("á»") !== -1 || raw.indexOf("\uFFFD") !== -1 || raw.indexOf("Đấu Năm") !== -1) {
      return false;
    }
    return Boolean(item.tieuDe && item.noiDung && String(item.noiDung).trim().length > 20);
  }

  function findUserEditedInStorage(postId) {
    if (!postId) return null;
    var keys = [
      "TUVI_BAI_VIET_CUSTOM", "BAI_VIET_CHUYEN_MUC_CUSTOM", "XEMNGAY_BAI_VIET_CUSTOM",
      "XEMTUOI_BAI_VIET_CUSTOM", "TAMLINH_BAI_VIET_CUSTOM", "PHONGTHUY_BAI_VIET_CUSTOM",
      "KIENTHUC_BAI_VIET_CUSTOM", "TUONGSO_BAI_VIET_CUSTOM"
    ];
    for (var i = 0; i < keys.length; i++) {
      try {
        var raw = localStorage.getItem(keys[i]);
        if (!raw) continue;
        var list = JSON.parse(raw);
        if (!Array.isArray(list)) continue;
        var found = list.find(function(x) { return x && x.id === postId && isCleanUserEdited(x); });
        if (found) return found;
      } catch (e) {}
    }
    return null;
  }

  // Khởi chạy tiến trình đồng bộ toàn diện trên LocalStorage của mọi trình duyệt
  function thucHienDongBoToanDien() {
    try {
      var storageKeys = [
        "TUVI_BAI_VIET_CUSTOM",
        "BAI_VIET_CHUYEN_MUC_CUSTOM",
        "BAI_VIET_CHUYEN_MUC",
        "XEMNGAY_BAI_VIET_CUSTOM",
        "XEMTUOI_BAI_VIET_CUSTOM",
        "TAMLINH_BAI_VIET_CUSTOM",
        "PHONGTHUY_BAI_VIET_CUSTOM",
        "KIENTHUC_BAI_VIET_CUSTOM",
        "TUONGSO_BAI_VIET_CUSTOM",
        "TAMLINH_LENGHI_DATA"
      ];

      storageKeys.forEach(function(k) {
        try {
          var raw = localStorage.getItem(k);
          if (!raw) return;

          var list = JSON.parse(raw);
          if (!Array.isArray(list)) return;

          var listChanged = false;
          for (var i = 0; i < list.length; i++) {
            var item = list[i];
            if (!item || !item.id) continue;

            if (MASTER_CLEAN[item.id] && !isCleanUserEdited(item)) {
              list[i] = chuanHoaItem(item);
              listChanged = true;
            }
          }

          if (listChanged) {
            localStorage.setItem(k, JSON.stringify(list));
          }
        } catch (eStorage) {}
      });

      // Kiểm tra và cập nhật DOM trang phụ nếu có
      var elSubDate = document.getElementById("tuvi-xongdat-date");
      if (elSubDate && (elSubDate.textContent.trim() === "26/09/2026" || elSubDate.textContent.trim() === "29/08/2026")) {
        elSubDate.textContent = "15/09/2026";
      }

      localStorage.setItem("DONG_BO_VERSION", BAN_CAP_NHAT_ID);
    } catch(errAll) {}
  }

  // Khóa chắn trực tiếp trước khi Modal hiển thị để đảm bảo 100% không bao giờ hiển thị bản cũ
  function baoVeModalHienThi() {
    if (typeof window.openArticleModal === 'function' && !window.openArticleModal._healedV6) {
      var origModal = window.openArticleModal;
      window.openArticleModal = function(postId, directPost) {
        var tId = postId || (directPost && directPost.id);
        var userEdited = isCleanUserEdited(directPost) ? directPost : findUserEditedInStorage(tId);
        if (userEdited) {
          directPost = userEdited;
          arguments[1] = directPost;
          return origModal.apply(this, arguments);
        }
        if (tId && MASTER_CLEAN[tId]) {
          var m = MASTER_CLEAN[tId];
          directPost = Object.assign({ id: tId }, m, { updatedAt: 1799999999999 });
          arguments[1] = directPost;
        }
        var ret = origModal.apply(this, arguments);

        // Hậu kiểm bảo vệ DOM sau khi modal được dựng (bỏ qua nếu đã có bản sửa của người dùng)
        setTimeout(function() {
          var curId = tId;
          if (curId && MASTER_CLEAN[curId] && !findUserEditedInStorage(curId)) {
            var mObj = MASTER_CLEAN[curId];
            var elDate = document.getElementById("modal-post-date");
            if (elDate) {
              elDate.textContent = mObj.ngayDang || "15/09/2026";
            }
            var elTitle = document.getElementById("modal-post-title");
            if (elTitle) {
              elTitle.textContent = mObj.tieuDe;
            }
            var elAuthor = document.getElementById("modal-post-author");
            if (elAuthor) {
              elAuthor.textContent = mObj.tacGia || "Thầy Duy Tâm Phúc";
            }
            var elContent = document.getElementById("modal-post-content");
            if (elContent) {
              elContent.innerHTML = mObj.noiDung;
            }
          }
        }, 10);

        return ret;
      };
      window.openArticleModal._healedV6 = true;
    }

      if (typeof window.getMasterArticleById === 'function' && !window.getMasterArticleById._healedV6) {
      var origGetMaster = window.getMasterArticleById;
      window.getMasterArticleById = function(targetId) {
        var userEdited = findUserEditedInStorage(targetId);
        if (userEdited) return userEdited;
        if (targetId && MASTER_CLEAN[targetId]) {
          return Object.assign({ id: targetId }, MASTER_CLEAN[targetId], { updatedAt: 1799999999999 });
        }
        return origGetMaster.apply(this, arguments);
      };
      window.getMasterArticleById._healedV6 = true;
    }
  }

  // Tự động kích hoạt ngay lập tức
  thucHienDongBoToanDien();
  baoVeModalHienThi();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      thucHienDongBoToanDien();
      baoVeModalHienThi();
    });
  }

  window.addEventListener("load", function() {
    thucHienDongBoToanDien();
    baoVeModalHienThi();
  });

  // Tái chạy sau khi các bộ máy Firestore / Network tải xong
  setTimeout(thucHienDongBoToanDien, 300);
  setTimeout(baoVeModalHienThi, 350);
  setTimeout(thucHienDongBoToanDien, 1000);
  setTimeout(baoVeModalHienThi, 1100);
  setTimeout(thucHienDongBoToanDien, 2000);
  setTimeout(baoVeModalHienThi, 2100);

  window.kichHoatDongBoToanDien = thucHienDongBoToanDien;
})();
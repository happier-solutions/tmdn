var DOM = {
  1:{n:"Chiến lược & Tăng trưởng",c:"d1"},
  2:{n:"Tài chính & Đầu tư",c:"d2"},
  3:{n:"Vận hành & Thực thi",c:"d3"},
  4:{n:"Tổ chức, Con người & Lãnh đạo",c:"d4"},
  5:{n:"Quản trị, Rủi ro & Kiểm soát",c:"d5"},
  6:{n:"Tư duy & Ra quyết định",c:"d6"}
};
var KIND = {fw:"Khung (Framework)",tool:"Công cụ phân tích",meth:"Phương pháp",sys:"Hệ thống quản lý",std:"Tiêu chuẩn / Hướng dẫn",dec:"Mô hình ra quyết định",fin:"Mô hình tài chính"};
var TIER = {1:"Tầng 1 · Cốt lõi",2:"Tầng 2 · Nâng cao",3:"Tầng 3 · Chuyên biệt"};
var STATUS = ["Chưa học","Đang học","Đang thực hành","Đã nắm vững"];
var LEVEL = ["Chưa đánh giá","1 · Hiểu khái niệm","2 · Giải thích không cần tài liệu","3 · Áp dụng vào một case","4 · Đánh giá được giới hạn","5 · Kết hợp nhiều framework"];

var F = [
{id:"pestel",n:"PESTEL",d:1,t:1,k:"tool",u:1,
 o:"Không có tác giả duy nhất. Thường truy về Francis Aguilar (mô hình ETPS, 1967). Có các biến thể PEST, STEEPLE.",
 q:"Môi trường bên ngoài đang thay đổi theo hướng nào và điều đó ảnh hưởng gì đến ta?",
 w:"Liệt kê các yếu tố vĩ mô bên ngoài doanh nghiệp để phát hiện cơ hội, đe dọa và xu hướng dài hạn.",
 c:["Political: chính trị, chính sách","Economic: kinh tế, lãi suất, tỷ giá","Social: nhân khẩu, hành vi tiêu dùng","Technological: công nghệ","Environmental: môi trường","Legal: pháp lý, quy định"],
 s:["Xác định phạm vi: thị trường, ngành, khung thời gian","Thu thập dữ kiện cho từng nhóm yếu tố từ nguồn đáng tin","Đánh giá mức tác động và độ chắc chắn của từng yếu tố","Chọn 3–5 yếu tố quan trọng nhất, nêu hàm ý chiến lược"],
 out:"Danh sách yếu tố ưu tiên kèm hàm ý hành động",
 x:"Dễ thành danh sách dài không xếp hạng. Không cho biết cấu trúc cạnh tranh trong ngành.",
 r:["porter","scenario","swot"]},
{id:"porter",n:"Porter's Five Forces",d:1,t:1,k:"fw",
 o:"Michael Porter, bài «How Competitive Forces Shape Strategy», Harvard Business Review, 1979.",
 q:"Ngành này hấp dẫn đến đâu và lợi nhuận bị ai chia sẻ?",
 w:"Đánh giá sức hấp dẫn và tiềm năng sinh lời của một ngành thông qua năm lực lượng cạnh tranh.",
 c:["Mức độ cạnh tranh giữa các đối thủ hiện tại","Nguy cơ từ đối thủ mới gia nhập","Nguy cơ từ sản phẩm thay thế","Quyền lực thương lượng của nhà cung cấp","Quyền lực thương lượng của khách hàng"],
 s:["Xác định ranh giới ngành cần phân tích","Đánh giá từng lực: cao, trung bình, thấp, kèm bằng chứng","Xác định lực nào quyết định lợi nhuận ngành","Tìm vị thế hoặc hành động làm giảm áp lực"],
 out:"Bản đánh giá cấu trúc ngành và các đòn bẩy định vị",
 x:"Là ảnh chụp tĩnh, yếu khi ranh giới ngành mờ hoặc thay đổi nhanh. Không phân tích nguồn lực nội tại.",
 r:["pestel","vrio","valuechain","ptw"]},
{id:"vrio",n:"VRIO",d:1,t:1,k:"fw",
 o:"Jay Barney (lý thuyết Resource-Based View, 1991; dạng VRIO trình bày trong sách «Gaining and Sustaining Competitive Advantage», 1997).",
 q:"Nguồn lực nào của ta thực sự tạo lợi thế cạnh tranh bền vững?",
 w:"Kiểm tra từng nguồn lực hoặc năng lực nội tại xem có tạo ra lợi thế cạnh tranh, và lợi thế đó kéo dài đến đâu.",
 c:["Value: có giá trị với khách hàng không","Rarity: có hiếm không","Imitability: khó bắt chước không","Organization: tổ chức có khai thác được không"],
 s:["Liệt kê nguồn lực và năng lực chính","Hỏi lần lượt 4 câu V-R-I-O cho từng mục","Phân loại: bất lợi, ngang bằng, lợi thế tạm thời, lợi thế bền vững","Quyết định đầu tư, bảo vệ hoặc loại bỏ"],
 out:"Bảng phân loại nguồn lực theo mức lợi thế",
 x:"Đánh giá mang tính chủ quan; dễ tự khen. Không nhìn ra thay đổi bên ngoài.",
 r:["porter","valuechain","ptw","swot"]},
{id:"swot",n:"SWOT",d:1,t:3,k:"tool",u:1,
 o:"Nguồn gốc còn tranh cãi. Thường gán cho Albert Humphrey (Stanford Research Institute, thập niên 1960) nhưng chưa được xác nhận chắc chắn.",
 q:"Điểm mạnh, điểm yếu bên trong gặp cơ hội, đe dọa bên ngoài ở đâu?",
 w:"Tóm tắt nhanh vị thế hiện tại bằng cách ghép yếu tố nội bộ với yếu tố bên ngoài.",
 c:["Strengths: điểm mạnh","Weaknesses: điểm yếu","Opportunities: cơ hội","Threats: đe dọa"],
 s:["Lấy đầu vào từ PESTEL, Five Forces, VRIO thay vì ý kiến cảm tính","Điền 4 ô, mỗi ô tối đa 5 ý, có bằng chứng","Ghép chéo: dùng mạnh để nắm cơ hội, vá yếu để né đe dọa","Chuyển thành 3–5 lựa chọn chiến lược cụ thể"],
 out:"Danh sách lựa chọn chiến lược rút ra từ ma trận ghép chéo",
 x:"Nếu không có dữ liệu đầu vào thì chỉ là danh sách ý kiến. Dùng một mình thì nông.",
 r:["pestel","porter","vrio","ptw"]},
{id:"ptw",n:"Playing to Win",d:1,t:1,k:"fw",
 o:"A.G. Lafley và Roger Martin, sách «Playing to Win», Harvard Business Review Press, 2013.",
 q:"Ta chọn cạnh tranh ở đâu và thắng bằng cách nào?",
 w:"Biến chiến lược thành chuỗi lựa chọn nối tiếp nhau, mỗi lựa chọn ràng buộc lựa chọn sau.",
 c:["Khát vọng chiến thắng","Cạnh tranh ở đâu (where to play)","Thắng bằng cách nào (how to win)","Năng lực cần có","Hệ thống quản lý hỗ trợ"],
 s:["Nêu khát vọng và mục đích","Chọn thị trường, khách hàng, kênh, sản phẩm","Chọn lợi thế khác biệt để thắng","Liệt kê năng lực bắt buộc và khoảng thiếu","Thiết kế hệ thống đo lường, cơ chế quản lý"],
 out:"Một trang chiến lược gồm năm lựa chọn nhất quán",
 x:"Chỉ là cấu trúc để suy nghĩ, không tự tạo ra lựa chọn tốt; cần dữ liệu từ các công cụ chẩn đoán.",
 r:["porter","vrio","blue","okr"]},
{id:"blue",n:"Blue Ocean Strategy",d:1,t:2,k:"fw",
 o:"W. Chan Kim và Renée Mauborgne (bài HBR 2004, sách «Blue Ocean Strategy», 2005).",
 q:"Làm sao tạo thị trường mới thay vì đánh nhau trong thị trường đã đông đúc?",
 w:"Tìm không gian thị trường chưa có cạnh tranh bằng cách đổi cách tạo giá trị cho khách hàng.",
 c:["Strategy canvas: vẽ đường giá trị so với đối thủ","Bốn hành động: loại bỏ, giảm, tăng, tạo mới (ERRC)","Phân biệt đại dương đỏ và đại dương xanh"],
 s:["Vẽ strategy canvas của ngành","Tìm yếu tố ngành đang chạy đua nhưng khách hàng không coi trọng","Áp dụng lưới ERRC để thiết kế đường giá trị mới","Kiểm chứng cầu và mô hình lợi nhuận"],
 out:"Đường giá trị mới và lưới ERRC",
 x:"Các ví dụ trong sách được chọn sau khi đã thành công, cần thận trọng khi khái quát. Cần kiểm chứng thị trường thật.",
 r:["ptw","ansoff","valuechain"]},
{id:"ansoff",n:"Ansoff Matrix",d:1,t:2,k:"fw",
 o:"Igor Ansoff, bài «Strategies for Diversification», Harvard Business Review, 1957.",
 q:"Ta tăng trưởng bằng sản phẩm hiện tại hay mới, thị trường hiện tại hay mới?",
 w:"Ma trận 2×2 phân loại bốn hướng tăng trưởng và mức rủi ro đi kèm.",
 c:["Thâm nhập thị trường (cũ–cũ)","Phát triển thị trường (cũ–mới)","Phát triển sản phẩm (mới–cũ)","Đa dạng hóa (mới–mới, rủi ro cao nhất)"],
 s:["Xác định sản phẩm và thị trường hiện có","Liệt kê ý tưởng tăng trưởng vào bốn ô","Ước tính quy mô, đầu tư, rủi ro từng ô","Chọn danh mục theo khẩu vị rủi ro và nguồn lực"],
 out:"Danh mục hướng tăng trưởng có xếp ưu tiên",
 x:"Chỉ cho biết hướng, không cho biết có đáng làm về tài chính hay không.",
 r:["bcg","npv","unit","ptw"]},
{id:"bcg",n:"BCG Growth-Share Matrix",d:1,t:2,k:"tool",
 o:"Bruce Henderson / Boston Consulting Group, đầu thập niên 1970.",
 q:"Nên rót vốn vào, giữ, hay rút khỏi mảng kinh doanh nào?",
 w:"Phân loại các đơn vị kinh doanh theo tốc độ tăng trưởng thị trường và thị phần tương đối để phân bổ vốn.",
 c:["Stars: tăng trưởng cao, thị phần cao","Cash cows: tăng trưởng thấp, thị phần cao","Question marks: tăng trưởng cao, thị phần thấp","Dogs: tăng trưởng thấp, thị phần thấp"],
 s:["Xác định các đơn vị kinh doanh","Tính tốc độ tăng trưởng thị trường và thị phần tương đối","Đặt vào ma trận","Quyết định đầu tư, thu hoạch, giữ hoặc thoái vốn"],
 out:"Bản đồ danh mục và đề xuất phân bổ vốn",
 x:"Thị phần cao không luôn đồng nghĩa lợi nhuận cao; định nghĩa thị trường ảnh hưởng mạnh đến kết quả. Bỏ qua mối liên kết giữa các mảng.",
 r:["ansoff","npv","three"]},
{id:"valuechain",n:"Value Chain Analysis",d:1,t:1,k:"fw",
 o:"Michael Porter, sách «Competitive Advantage», 1985.",
 q:"Hoạt động nào trong chuỗi tạo ra giá trị và chi phí, và ta khác đối thủ ở đâu?",
 w:"Chia doanh nghiệp thành các hoạt động để tìm nguồn lợi thế chi phí hoặc khác biệt hóa.",
 c:["Hoạt động chính: hậu cần đầu vào, vận hành, hậu cần đầu ra, marketing và bán hàng, dịch vụ","Hoạt động hỗ trợ: hạ tầng, nhân sự, công nghệ, mua sắm","Biên lợi nhuận (margin)"],
 s:["Vẽ chuỗi hoạt động thực tế của công ty","Gắn chi phí và giá trị cho từng hoạt động","So sánh với đối thủ hoặc chuẩn ngành","Chọn hoạt động cần cải thiện, thuê ngoài hoặc tập trung"],
 out:"Bản đồ hoạt động kèm nguồn lợi thế và cơ hội cải thiện",
 x:"Khó áp dụng cho dịch vụ và nền tảng không có chuỗi tuyến tính rõ ràng; cần dữ liệu chi phí theo hoạt động.",
 r:["vrio","porter","lean","unit"]},
{id:"scenario",n:"Scenario Planning",d:1,t:2,k:"meth",
 o:"Phát triển tại Royal Dutch Shell từ đầu thập niên 1970, gắn với Pierre Wack.",
 q:"Nếu tương lai đi theo những hướng khác nhau, chiến lược của ta còn đứng vững không?",
 w:"Xây dựng vài kịch bản tương lai khác biệt để thử độ bền của chiến lược và nhận ra tín hiệu sớm.",
 c:["Yếu tố dẫn dắt (drivers)","Yếu tố bất định then chốt","Kịch bản nhất quán (thường 2–4)","Tín hiệu cảnh báo sớm"],
 s:["Xác định câu hỏi chiến lược và tầm nhìn thời gian","Liệt kê yếu tố dẫn dắt, tách phần chắc chắn và bất định","Chọn hai trục bất định lớn nhất, dựng kịch bản","Thử chiến lược trong từng kịch bản, xác định tín hiệu theo dõi"],
 out:"Bộ kịch bản, quyết định bền vững và danh sách tín hiệu",
 x:"Kịch bản không phải dự báo. Dễ thành bài tập viết truyện nếu không gắn với quyết định cụ thể.",
 r:["pestel","ooda","ptw","coso"]},
{id:"three",n:"Mô hình ba báo cáo tài chính",d:2,t:1,k:"fin",
 o:"Thực hành kế toán – tài chính doanh nghiệp, không có tác giả duy nhất.",
 q:"Công ty có khỏe về tài chính và lợi nhuận có biến thành tiền thật không?",
 w:"Liên kết báo cáo kết quả kinh doanh, bảng cân đối và lưu chuyển tiền tệ thành một mô hình dự phóng thống nhất.",
 c:["Income Statement: doanh thu, Gross Margin, EBITDA, Operating Margin","Balance Sheet: tài sản, nợ, vốn chủ, Working Capital","Cash Flow Statement: dòng tiền hoạt động, đầu tư, tài chính","Free Cash Flow"],
 s:["Thu thập số liệu lịch sử và xác định giả định chính","Dự phóng doanh thu và chi phí","Dự phóng bảng cân đối và lưu chuyển tiền, kiểm tra cân bằng","Chạy kịch bản và độ nhạy; nêu hàm ý về vốn và thanh khoản"],
 out:"Mô hình dự phóng 3–5 năm có kịch bản và độ nhạy",
 x:"Kết quả chỉ tốt bằng giả định. Mô hình phức tạp che giấu sai sót nếu không có kiểm tra nhất quán.",
 r:["dupont","npv","unit","zbb"]},
{id:"dupont",n:"DuPont Analysis",d:2,t:1,k:"fin",u:1,
 o:"Gắn với DuPont Corporation, thường gán cho Donaldson Brown (khoảng thập niên 1910). Chưa đối chiếu nguồn gốc gốc.",
 q:"ROE cao hay thấp là do biên lợi nhuận, hiệu suất tài sản hay đòn bẩy?",
 w:"Phân rã ROE thành các thành phần để biết sức khỏe lợi nhuận đến từ đâu.",
 c:["ROE = Biên lợi nhuận ròng × Vòng quay tài sản × Đòn bẩy tài chính","Liên hệ ROA và ROIC"],
 s:["Tính ba thành phần nhiều kỳ và so với đối thủ","Xác định thành phần gây chênh lệch","Truy nguyên nhân vận hành đằng sau","Đặt mục tiêu cải thiện cho từng thành phần"],
 out:"Bảng phân rã ROE theo thời gian và so chuẩn ngành",
 x:"ROE cao nhờ nợ nhiều là rủi ro, không phải hiệu quả. Dùng số kế toán, chịu ảnh hưởng chính sách kế toán.",
 r:["three","unit","npv","bsc"]},
{id:"unit",n:"Unit Economics",d:2,t:1,k:"fin",
 o:"Không có tác giả duy nhất; phổ biến trong startup và SaaS.",
 q:"Mỗi khách hàng hoặc mỗi đơn vị bán ra có lời không, và tăng trưởng có tạo ra giá trị thật?",
 w:"Xem lãi lỗ trên một đơn vị (khách hàng, đơn hàng, chuyến) để biết mô hình kinh doanh có thể mở rộng được không.",
 c:["CAC: chi phí có được khách hàng","LTV: giá trị vòng đời khách hàng","Biên đóng góp (contribution margin)","Payback Period: thời gian hoàn vốn CAC","Churn và retention"],
 s:["Chọn đơn vị phân tích","Tính doanh thu và chi phí biến đổi trên mỗi đơn vị","Tính CAC, LTV, thời gian hoàn vốn","Phân khúc để tìm nhóm lời và nhóm lỗ","Đặt mục tiêu, ví dụ LTV/CAC và thời gian hoàn vốn phù hợp ngành"],
 out:"Bảng unit economics theo phân khúc khách hàng",
 x:"LTV nhạy với giả định churn. Tính sai CAC (thiếu chi phí gián tiếp) làm kết luận quá lạc quan.",
 r:["three","dupont","npv","ansoff"]},
{id:"npv",n:"NPV & IRR",d:2,t:1,k:"fin",
 o:"Lý thuyết tài chính doanh nghiệp (chiết khấu dòng tiền), không có tác giả duy nhất.",
 q:"Dự án đầu tư này có tạo ra giá trị cao hơn chi phí vốn không?",
 w:"Quy dòng tiền tương lai về hiện tại để so sánh các khoản đầu tư.",
 c:["NPV: tổng dòng tiền chiết khấu trừ vốn đầu tư","IRR: tỷ suất làm NPV bằng 0","Cost of Capital, WACC làm tỷ lệ chiết khấu","Payback Period"],
 s:["Ước tính dòng tiền tăng thêm của dự án","Chọn tỷ lệ chiết khấu phù hợp rủi ro (WACC hoặc cao hơn)","Tính NPV và IRR, so với các lựa chọn khác","Chạy độ nhạy và kịch bản; quyết định theo NPV kèm rủi ro"],
 out:"Bản đánh giá dự án: NPV, IRR, độ nhạy, khuyến nghị",
 x:"Rất nhạy với giả định dòng tiền và tỷ lệ chiết khấu. IRR có thể gây hiểu nhầm khi dòng tiền đổi dấu nhiều lần hoặc so sánh dự án quy mô khác nhau.",
 r:["three","unit","ansoff","dupont"]},
{id:"zbb",n:"Zero-Based Budgeting",d:2,t:3,k:"meth",
 o:"Peter Pyhrr tại Texas Instruments, bài «Zero-Base Budgeting», Harvard Business Review, 1970.",
 q:"Mỗi khoản chi có còn xứng đáng tồn tại nếu bắt đầu từ con số không?",
 w:"Mỗi kỳ ngân sách đều phải biện minh lại toàn bộ chi phí thay vì cộng thêm vào năm trước.",
 c:["Gói quyết định (decision packages)","Xếp hạng ưu tiên chi tiêu","Phân bổ theo thứ tự ưu tiên đến hết nguồn lực"],
 s:["Chia chi phí thành các đơn vị quyết định","Mỗi đơn vị trình bày mục tiêu, chi phí, phương án","Xếp hạng tất cả đơn vị","Cấp ngân sách theo thứ hạng đến giới hạn"],
 out:"Ngân sách xếp hạng theo ưu tiên, danh sách khoản cắt giảm",
 x:"Tốn nhiều công sức nếu làm hằng năm cho mọi khoản. Có thể gây cắt giảm đầu tư dài hạn.",
 r:["three","okr","lean"]},
{id:"bsc",n:"Balanced Scorecard",d:3,t:1,k:"fw",
 o:"Robert Kaplan và David Norton, bài HBR 1992, sách «The Balanced Scorecard», 1996.",
 q:"Ta đo hiệu suất doanh nghiệp bằng gì ngoài các con số tài chính?",
 w:"Chuyển chiến lược thành hệ thống chỉ tiêu cân bằng giữa tài chính và các động lực tạo ra kết quả tài chính.",
 c:["Tài chính","Khách hàng","Quy trình nội bộ","Học hỏi và phát triển","Bản đồ chiến lược (strategy map) nối các góc nhìn"],
 s:["Làm rõ chiến lược","Vẽ bản đồ chiến lược theo quan hệ nhân quả","Chọn mục tiêu, chỉ tiêu, mốc và sáng kiến cho mỗi góc nhìn","Gắn trách nhiệm và nhịp rà soát"],
 out:"Strategy map và bảng chỉ tiêu theo bốn góc nhìn",
 x:"Dễ thành danh sách quá nhiều chỉ tiêu. Không tự tạo ra chiến lược.",
 r:["okr","hoshin","ptw","dupont"]},
{id:"okr",n:"OKR",d:3,t:1,k:"meth",
 o:"Andy Grove (Intel); phổ biến qua John Doerr, sách «Measure What Matters», 2018, và Google.",
 q:"Ta tập trung vào điều gì quan trọng nhất kỳ này và đo bằng gì?",
 w:"Đặt mục tiêu định tính truyền cảm hứng kèm kết quả then chốt đo được, rà soát theo chu kỳ ngắn.",
 c:["Objective: mục tiêu","Key Results: kết quả then chốt đo được","Chu kỳ (thường quý)","Chấm điểm và rà soát"],
 s:["Công bố ưu tiên chiến lược","Các nhóm đề xuất O (ít) và KR (3–5 mỗi O)","Thống nhất theo cả chiều dọc và ngang","Theo dõi hằng tuần, chấm điểm và rút bài học cuối kỳ"],
 out:"Bộ OKR công ty, nhóm và cá nhân; báo cáo chấm điểm",
 x:"Gắn OKR với thưởng cá nhân làm người ta đặt mục tiêu thấp. Quá nhiều OKR làm mất tập trung.",
 r:["bsc","hoshin","ptw","pdca"]},
{id:"hoshin",n:"Hoshin Kanri",d:3,t:2,k:"sys",u:1,
 o:"Phát triển ở Nhật từ thập niên 1960 trong phong trào quản lý chất lượng; nguồn gốc cụ thể chưa đối chiếu.",
 q:"Làm sao cả tổ chức cùng hướng về vài mục tiêu đột phá và cải tiến mỗi ngày?",
 w:"Triển khai chính sách: biến mục tiêu dài hạn thành kế hoạch từng cấp qua đối thoại hai chiều, gắn với PDCA.",
 c:["Tầm nhìn và mục tiêu đột phá (3–5 năm)","Kế hoạch năm","Catchball: trao đổi qua lại giữa các cấp","Rà soát định kỳ theo PDCA"],
 s:["Xác định vài ưu tiên đột phá","Triển khai xuống từng cấp, đối thoại catchball","Lập kế hoạch hành động và chỉ số","Rà soát hằng tháng và cuối năm, điều chỉnh"],
 out:"Cây triển khai chính sách và bảng rà soát",
 x:"Cần văn hóa kỷ luật và đối thoại; áp dụng hình thức sẽ thành kế hoạch từ trên xuống.",
 r:["bsc","okr","pdca","lean"]},
{id:"lean",n:"Lean Management",d:3,t:2,k:"sys",
 o:"Toyota Production System (Taiichi Ohno, Eiji Toyoda). Thuật ngữ «lean» phổ biến qua Womack, Jones và Roos, «The Machine That Changed the World», 1990.",
 q:"Hoạt động nào không tạo giá trị cho khách hàng và làm sao loại bỏ?",
 w:"Hệ thống quản lý tập trung giá trị khách hàng, loại bỏ lãng phí và cải tiến liên tục.",
 c:["Xác định giá trị","Bản đồ dòng giá trị","Dòng chảy","Kéo (pull)","Hoàn thiện liên tục","Các loại lãng phí"],
 s:["Xác định giá trị theo góc nhìn khách hàng","Vẽ bản đồ dòng giá trị hiện tại","Loại bỏ lãng phí, tạo dòng chảy","Chuẩn hóa và cải tiến lặp lại"],
 out:"Bản đồ dòng giá trị trạng thái hiện tại và tương lai",
 x:"Cắt giảm cực đoan làm mất khả năng chịu cú sốc. Lean là văn hóa, không chỉ bộ công cụ.",
 r:["sixsigma","toc","pdca","valuechain"]},
{id:"sixsigma",n:"Six Sigma DMAIC",d:3,t:2,k:"meth",
 o:"Motorola, giữa thập niên 1980, gắn với Bill Smith; phổ biến rộng qua General Electric.",
 q:"Quy trình biến động ở đâu và làm sao giảm lỗi dựa trên dữ liệu?",
 w:"Phương pháp cải tiến quy trình theo dữ liệu để giảm biến thiên và khuyết tật.",
 c:["Define: xác định vấn đề","Measure: đo hiện trạng","Analyze: phân tích nguyên nhân","Improve: cải tiến","Control: duy trì kiểm soát"],
 s:["Define: phát biểu vấn đề, phạm vi, mục tiêu","Measure: đo năng lực quy trình hiện tại","Analyze: tìm nguyên nhân gốc bằng dữ liệu","Improve và Control: thử giải pháp, chuẩn hóa, giám sát"],
 out:"Dự án cải tiến có số liệu trước và sau, kế hoạch kiểm soát",
 x:"Nặng thống kê, phù hợp quy trình lặp lại có dữ liệu; kém hợp với bài toán sáng tạo.",
 r:["lean","rca","pdca","toc"]},
{id:"toc",n:"Theory of Constraints",d:3,t:2,k:"meth",
 o:"Eliyahu Goldratt, tiểu thuyết quản lý «The Goal», 1984.",
 q:"Điểm nghẽn nào giới hạn toàn hệ thống?",
 w:"Mọi hệ thống bị giới hạn bởi một số ít ràng buộc; cải thiện chỗ khác không làm tăng sản lượng chung.",
 c:["Năm bước tập trung","Ràng buộc (bottleneck)","Drum–Buffer–Rope","Throughput, Inventory, Operating Expense"],
 s:["Xác định ràng buộc","Khai thác tối đa ràng buộc","Cho các khâu khác phục vụ ràng buộc","Nâng cấp ràng buộc","Lặp lại, tránh ì tâm lý"],
 out:"Bản đồ ràng buộc và kế hoạch khai thác",
 x:"Khó áp dụng khi ràng buộc là chính sách hoặc thị trường; ràng buộc dịch chuyển nên phải theo dõi.",
 r:["lean","sixsigma","rca"]},
{id:"pdca",n:"PDCA Cycle",d:3,t:3,k:"meth",
 o:"Chu trình Shewhart (Walter Shewhart), được W. Edwards Deming phổ biến.",
 q:"Ta cải tiến liên tục như thế nào, học từ mỗi vòng ra sao?",
 w:"Vòng lặp Lập kế hoạch – Thực hiện – Kiểm tra – Hành động để cải tiến liên tục.",
 c:["Plan","Do","Check (Study)","Act"],
 s:["Plan: nêu giả thuyết, mục tiêu, kế hoạch thử","Do: làm thử ở quy mô nhỏ","Check: so kết quả với kỳ vọng","Act: chuẩn hóa nếu tốt, điều chỉnh nếu chưa"],
 out:"Nhật ký các vòng cải tiến",
 x:"Dễ bỏ qua bước Check. Không phù hợp để giải quyết vấn đề chiến lược lớn một mình.",
 r:["hoshin","sixsigma","lean","rca"]},
{id:"7s",n:"McKinsey 7S",d:4,t:1,k:"fw",
 o:"Tom Peters, Robert Waterman, Richard Pascale, Anthony Athos (McKinsey), đầu thập niên 1980; bài Waterman, Peters, Phillips, 1980.",
 q:"Các yếu tố của tổ chức có ăn khớp với nhau và với chiến lược không?",
 w:"Chẩn đoán mức độ nhất quán giữa bảy yếu tố của tổ chức.",
 c:["Cứng: Strategy, Structure, Systems","Mềm: Shared values, Skills, Style, Staff","Shared values nằm ở trung tâm"],
 s:["Mô tả trạng thái hiện tại của bảy yếu tố","Mô tả trạng thái mong muốn","Tìm điểm lệch và mâu thuẫn giữa các yếu tố","Ưu tiên thay đổi và lập lộ trình"],
 out:"Bảng chẩn đoán 7S hiện tại và mong muốn, danh sách khoảng cách",
 x:"Mô tả chứ không đưa ra giải pháp; kết quả phụ thuộc người đánh giá.",
 r:["star","kotter","ptw","bsc"]},
{id:"star",n:"Galbraith Star Model",d:4,t:2,k:"fw",
 o:"Jay Galbraith, các công trình về thiết kế tổ chức từ thập niên 1970.",
 q:"Cơ cấu và cơ chế vận hành nào phù hợp để chiến lược chạy được?",
 w:"Thiết kế tổ chức bằng năm yếu tố phải khớp với chiến lược.",
 c:["Strategy","Structure","Processes","Rewards","People"],
 s:["Làm rõ chiến lược và điều kiện thành công","Chọn mô hình cơ cấu","Thiết kế quy trình và liên kết ngang","Thiết kế thưởng và nhân sự; kiểm tra tính nhất quán"],
 out:"Bản thiết kế tổ chức",
 x:"Thay đổi một yếu tố phải kéo theo bốn yếu tố còn lại, nếu không sẽ lệch.",
 r:["7s","raci","rapid","kotter"]},
{id:"raci",n:"RACI Matrix",d:4,t:3,k:"tool",u:1,
 o:"Ma trận phân công trách nhiệm; nguồn gốc cụ thể không rõ, phổ biến trong quản lý dự án.",
 q:"Ai chịu trách nhiệm, ai phê duyệt, ai cần tham vấn cho từng việc?",
 w:"Làm rõ vai trò trong từng nhiệm vụ để giảm chồng chéo và bỏ sót.",
 c:["Responsible: người thực hiện","Accountable: người chịu trách nhiệm cuối, chỉ một người","Consulted: được tham vấn","Informed: được thông báo"],
 s:["Liệt kê nhiệm vụ và vai trò","Gán R, A, C, I","Đảm bảo mỗi nhiệm vụ có đúng một A","Rà soát với những người liên quan"],
 out:"Ma trận RACI",
 x:"Không nói ai có quyền quyết định cuối khi có tranh chấp; với quyết định lớn nên dùng RAPID.",
 r:["rapid","star","7s"]},
{id:"rapid",n:"RAPID",d:4,t:2,k:"dec",
 o:"Bain & Company; Paul Rogers và Marcia Blenko, bài «Who Has the D?», Harvard Business Review, 2006.",
 q:"Ai đề xuất, ai đồng ý, ai quyết định, ai thực hiện?",
 w:"Làm rõ vai trò trong các quyết định quan trọng để quyết định nhanh và không bị mắc kẹt.",
 c:["Recommend: đề xuất","Agree: đồng ý (có quyền phủ quyết)","Perform: thực hiện","Input: góp ý","Decide: quyết định"],
 s:["Chọn các quyết định then chốt hay bị kẹt","Gán vai trò, chỉ một người Decide","Giảm số người có quyền Agree","Rà soát tốc độ và chất lượng quyết định"],
 out:"Bảng vai trò quyết định cho các quyết định then chốt",
 x:"Chỉ làm rõ vai trò, không bảo đảm chất lượng quyết định.",
 r:["raci","star","mece"]},
{id:"kotter",n:"Kotter 8-Step",d:4,t:2,k:"fw",
 o:"John Kotter, bài «Leading Change: Why Transformation Efforts Fail», Harvard Business Review, 1995; sách «Leading Change», 1996.",
 q:"Làm sao dẫn dắt thay đổi lớn mà không bị chững lại?",
 w:"Tám bước dẫn dắt chuyển đổi tổ chức, nhấn mạnh tính cấp bách, liên minh và củng cố thành quả.",
 c:["Tạo cảm giác cấp bách","Lập liên minh dẫn dắt","Xây tầm nhìn và chiến lược","Truyền thông tầm nhìn","Tháo gỡ rào cản","Tạo thắng lợi ngắn hạn","Củng cố và đẩy tiếp","Gắn vào văn hóa"],
 s:["Chẩn đoán lý do cần thay đổi","Lập liên minh và tầm nhìn","Hành động: gỡ rào cản, tạo thắng lợi sớm","Củng cố và đưa vào văn hóa"],
 out:"Kế hoạch dẫn dắt thay đổi theo giai đoạn",
 x:"Mô hình theo trình tự, thực tế thường lặp và chồng lấn; thiếu bằng chứng thực nghiệm chặt chẽ.",
 r:["7s","star","okr","rapid"]},
{id:"situational",n:"Situational Leadership",d:4,t:3,k:"fw",u:1,
 o:"Paul Hersey và Ken Blanchard, cuối thập niên 1960; Blanchard phát triển bản SLII (1985). Có hai phiên bản khác nhau.",
 q:"Phong cách lãnh đạo nào phù hợp với mức độ sẵn sàng của từng người?",
 w:"Điều chỉnh mức chỉ đạo và hỗ trợ theo năng lực và động lực của nhân viên với từng nhiệm vụ cụ thể.",
 c:["Phong cách: chỉ đạo, huấn luyện, hỗ trợ, ủy thác (tên theo SLII)","Mức phát triển của nhân viên theo nhiệm vụ","Hành vi chỉ đạo và hỗ trợ"],
 s:["Xác định nhiệm vụ cụ thể","Đánh giá mức năng lực và cam kết của người đó với nhiệm vụ","Chọn phong cách tương ứng","Theo dõi và điều chỉnh khi họ tiến bộ"],
 out:"Kế hoạch phát triển và cách giao việc cho từng nhân sự",
 x:"Bằng chứng thực nghiệm hạn chế; đơn giản hóa con người; không thay thế phản hồi cụ thể.",
 r:["kotter","7s","rapid"]},
{id:"coso",n:"COSO ERM",d:5,t:1,k:"std",
 o:"COSO. Khung ERM ban hành 2004; bản cập nhật 2017 «Enterprise Risk Management: Integrating with Strategy and Performance».",
 q:"Rủi ro nào ảnh hưởng đến chiến lược và kết quả và ta quản trị chúng ra sao?",
 w:"Khung quản trị rủi ro doanh nghiệp gắn rủi ro với chiến lược và hiệu suất.",
 c:["Governance and Culture","Strategy and Objective-Setting","Performance","Review and Revision","Information, Communication and Reporting","(5 thành phần, 20 nguyên tắc)"],
 s:["Xác lập quản trị và văn hóa rủi ro","Gắn rủi ro với chiến lược và mục tiêu","Nhận diện, đánh giá, ưu tiên và ứng phó rủi ro","Rà soát, truyền thông và báo cáo"],
 out:"Hồ sơ rủi ro doanh nghiệp, khẩu vị rủi ro, báo cáo rủi ro",
 x:"Là khung ở mức nguyên tắc, cần cụ thể hóa; không phải tiêu chuẩn chứng nhận.",
 r:["iso","threelines","bowtie","bsc"]},
{id:"iso",n:"ISO 31000",d:5,t:2,k:"std",
 o:"Tổ chức Tiêu chuẩn hóa Quốc tế (ISO); ban hành 2009, bản sửa đổi 2018.",
 q:"Có quy trình quản lý rủi ro chung nào áp dụng cho mọi tổ chức?",
 w:"Hướng dẫn quốc tế về nguyên tắc, khung và quy trình quản lý rủi ro cho mọi loại hình tổ chức.",
 c:["Nguyên tắc","Khung (framework)","Quy trình: thiết lập bối cảnh, nhận diện, phân tích, đánh giá, xử lý rủi ro; trao đổi, giám sát"],
 s:["Thiết lập bối cảnh và tiêu chí rủi ro","Nhận diện, phân tích, đánh giá","Xử lý rủi ro","Giám sát, rà soát, báo cáo"],
 out:"Quy trình và sổ đăng ký rủi ro",
 x:"Là hướng dẫn, không dùng để chứng nhận. Tiêu chuẩn đầy đủ có phí.",
 r:["coso","bowtie","threelines"]},
{id:"threelines",n:"Three Lines Model",d:5,t:3,k:"std",
 o:"The Institute of Internal Auditors (IIA), bản 2020, cập nhật từ mô hình «Three Lines of Defense».",
 q:"Ai làm gì trong quản trị, quản lý rủi ro và kiểm toán?",
 w:"Mô tả vai trò của hội đồng quản trị, quản lý, chức năng rủi ro – tuân thủ và kiểm toán nội bộ.",
 c:["Cơ quan quản trị: giám sát, chịu trách nhiệm","Quản lý (tuyến 1 và 2): vận hành, quản lý rủi ro","Kiểm toán nội bộ (tuyến 3): đảm bảo độc lập","Kiểm toán bên ngoài, cơ quan quản lý"],
 s:["Vẽ sơ đồ vai trò hiện tại","Tìm khoảng trống và chồng chéo","Làm rõ ranh giới và kênh báo cáo","Rà soát định kỳ"],
 out:"Sơ đồ vai trò và trách nhiệm quản trị rủi ro",
 x:"Dễ bị hiểu thành cấu trúc tổ chức cứng. Cần ngữ cảnh để áp dụng.",
 r:["coso","iso","rapid"]},
{id:"stakeholder",n:"Stakeholder Mapping",d:5,t:3,k:"tool",
 o:"Lý thuyết các bên liên quan (R. Edward Freeman, 1984); ma trận quyền lực – quan tâm do Mendelow (1991).",
 q:"Ai ảnh hưởng đến ta, ai bị ta ảnh hưởng, và nên quản lý quan hệ ra sao?",
 w:"Xác định và phân loại các bên liên quan để thiết kế cách tương tác.",
 c:["Quyền lực (power)","Mức quan tâm (interest)","Bốn nhóm: giám sát chặt, giữ hài lòng, thông tin đầy đủ, theo dõi"],
 s:["Liệt kê các bên liên quan","Đánh giá quyền lực và mức quan tâm","Vẽ vào ma trận","Lập kế hoạch tương tác cho từng nhóm"],
 out:"Bản đồ bên liên quan và kế hoạch tương tác",
 x:"Thay đổi theo thời gian, cần cập nhật; không nói nên làm gì với xung đột lợi ích.",
 r:["kotter","coso","pestel"]},
{id:"bowtie",n:"Bowtie Analysis",d:5,t:3,k:"tool",u:1,
 o:"Dùng rộng rãi trong ngành dầu khí và an toàn từ khoảng thập niên 1970–80; nguồn gốc cụ thể chưa rõ.",
 q:"Rủi ro nghiêm trọng này xảy ra từ đâu, hậu quả ra sao, và hàng rào nào đang ngăn chặn?",
 w:"Vẽ một sự kiện nguy hiểm với các nguyên nhân bên trái, hậu quả bên phải và hàng rào kiểm soát ở giữa.",
 c:["Sự kiện trung tâm (top event)","Mối đe dọa và hàng rào phòng ngừa","Hậu quả và hàng rào giảm thiểu","Yếu tố làm hàng rào suy yếu"],
 s:["Chọn rủi ro nghiêm trọng cần phân tích","Liệt kê mối đe dọa và hậu quả","Gắn hàng rào kiểm soát, đánh giá độ tin cậy","Bổ sung hàng rào thiếu và gán người chịu trách nhiệm"],
 out:"Sơ đồ bowtie cho các rủi ro nghiêm trọng",
 x:"Phù hợp rủi ro vận hành và an toàn, kém phù hợp rủi ro chiến lược.",
 r:["coso","iso","rca"]},
{id:"mece",n:"MECE & Issue Tree",d:6,t:1,k:"tool",
 o:"Barbara Minto (McKinsey, thập niên 1970), sách «The Pyramid Principle»; MECE thường gắn với Minto.",
 q:"Làm sao chia vấn đề phức tạp thành các phần không trùng lặp và không bỏ sót?",
 w:"Chia vấn đề thành các nhánh loại trừ nhau và bao phủ toàn bộ để phân tích có hệ thống.",
 c:["MECE: Mutually Exclusive, Collectively Exhaustive","Cây vấn đề (issue tree)","Cây giả thuyết","Nguyên tắc kim tự tháp"],
 s:["Phát biểu câu hỏi chính xác","Chọn tiêu chí chia (một tiêu chí mỗi tầng)","Kiểm tra: không trùng, không sót","Ưu tiên nhánh, gán phân tích cho từng nhánh"],
 out:"Cây vấn đề và kế hoạch phân tích",
 x:"Nhiều cách chia MECE đều đúng, chọn sai cách thì mất nhiều thời gian. Dễ chia quá chi tiết.",
 r:["rca","first","porter","rapid"]},
{id:"first",n:"First Principles Thinking",d:6,t:2,k:"dec",u:1,
 o:"Khái niệm triết học từ Aristotle; được nhiều nhà kinh doanh sau này dùng, không có tác giả thương hiệu duy nhất.",
 q:"Điều gì thực sự đúng, sau khi loại bỏ các giả định theo thói quen?",
 w:"Tách vấn đề đến các sự thật cơ bản rồi xây lại giải pháp từ đó thay vì suy luận theo tương tự.",
 c:["Xác định giả định hiện có","Phân rã đến sự thật cơ bản","Xây dựng lại giải pháp từ nền tảng"],
 s:["Nêu giải pháp và giả định hiện tại","Hỏi liên tục tại sao đến khi chạm sự thật","Loại giả định không có cơ sở","Thiết kế phương án mới và thử nghiệm"],
 out:"Danh sách giả định bị thách thức và phương án mới",
 x:"Tốn thời gian; không phải mọi quyết định đều cần làm từ đầu. Dễ nhầm giả định với sự thật.",
 r:["mece","rca","blue"]},
{id:"ooda",n:"OODA Loop",d:6,t:3,k:"dec",u:1,
 o:"John Boyd (Không quân Mỹ), phát triển chủ yếu qua các bài thuyết trình từ thập niên 1970–80, không phải một công trình xuất bản chính thức.",
 q:"Làm sao quan sát, định hướng, quyết định và hành động nhanh hơn đối thủ trong môi trường biến động?",
 w:"Chu trình ra quyết định nhanh trong môi trường cạnh tranh và bất định.",
 c:["Observe","Orient (nhận thức và bối cảnh)","Decide","Act"],
 s:["Quan sát thông tin mới","Định hướng: diễn giải theo kinh nghiệm và bối cảnh","Quyết định","Hành động và quan sát lại phản hồi"],
 out:"Nhịp ra quyết định nhanh có phản hồi",
 x:"Thường bị hiểu đơn giản thành «vòng lặp 4 bước»; phần Orient mới là cốt lõi. Không thay thế phân tích sâu.",
 r:["scenario","pdca","rca"]},
{id:"rca",n:"Root Cause Analysis (5 Whys / Fishbone)",d:6,t:1,k:"tool",
 o:"5 Whys: Sakichi Toyoda, phát triển tại Toyota. Fishbone: Kaoru Ishikawa, thập niên 1960.",
 q:"Nguyên nhân gốc của vấn đề này là gì, không phải triệu chứng?",
 w:"Truy từ hiện tượng đến nguyên nhân gốc để xử lý dứt điểm thay vì vá tạm.",
 c:["5 Whys: hỏi tại sao nhiều lần","Fishbone (Ishikawa): các nhánh nguyên nhân","Phân biệt triệu chứng, nguyên nhân trực tiếp, nguyên nhân gốc"],
 s:["Phát biểu vấn đề bằng dữ kiện","Liệt kê nguyên nhân khả dĩ bằng Fishbone","Truy sâu bằng 5 Whys, kiểm chứng bằng dữ liệu","Hành động khắc phục và phòng ngừa, đo kết quả"],
 out:"Báo cáo nguyên nhân gốc và kế hoạch khắc phục",
 x:"5 Whys dễ dừng ở nguyên nhân quen thuộc và chỉ đi theo một chuỗi. Cần dữ liệu để kiểm chứng.",
 r:["mece","sixsigma","pdca","toc"]}
];

var STAGES = [
 {n:"Chẩn đoán chiến lược",ask:"Ta đang ở đâu?",ids:["pestel","porter","swot","vrio"]},
 {n:"Hoạch định chiến lược",ask:"Ta chọn đi đâu và thắng bằng cách nào?",ids:["ptw","blue","ansoff","valuechain","bcg","scenario"],note:"BCG và Scenario Planning được xếp thêm vào giai đoạn này."},
 {n:"Tài chính & phân bổ nguồn lực",ask:"Đầu tư vào đâu có giá trị?",ids:["three","npv","unit","dupont","zbb"]},
 {n:"Thiết kế tổ chức",ask:"Ai làm gì, ai quyết định?",ids:["7s","star","raci","rapid","kotter","situational"]},
 {n:"Thực thi chiến lược",ask:"Biến chiến lược thành kết quả?",ids:["bsc","okr","hoshin","lean","sixsigma","toc"]},
 {n:"Quản trị & rà soát hiệu suất",ask:"Ta kiểm soát rủi ro và học hỏi?",ids:["coso","iso","threelines","pdca","stakeholder","bowtie"]},
 {n:"Ra quyết định điều hành",ask:"Ta suy nghĩ và quyết định thế nào?",ids:["mece","first","ooda","rca"]}
];
var LOOPS = [
 "Rà soát hiệu suất và rủi ro quay lại làm thay đổi lựa chọn chiến lược.",
 "Kết quả thực thi điều chỉnh việc phân bổ vốn và ngân sách.",
 "Năng lực tài chính giới hạn những chiến lược khả thi.",
 "Thiết kế tổ chức quyết định chiến lược có chạy được hay không.",
 "Bài học từ thực thi (PDCA, RCA) cập nhật lại chẩn đoán môi trường.",
 "Hành động cải thiện ở khâu vận hành làm đổi số liệu tài chính (DuPont, unit economics)."
];
var FIND = [
 ["Ngành này có hấp dẫn không?",["porter","pestel"]],
 ["Lợi thế cạnh tranh của ta là gì?",["vrio","valuechain"]],
 ["Nên tăng trưởng ở đâu?",["ansoff","bcg","blue"]],
 ["Tương lai quá bất định",["scenario","ooda"]],
 ["Tăng trưởng có tạo ra giá trị thật không?",["unit","dupont","three"]],
 ["Có nên đầu tư dự án này?",["npv","unit"]],
 ["Phối hợp trong công ty kém, mâu thuẫn",["7s","star"]],
 ["Ai quyết định cái gì?",["raci","rapid"]],
 ["Chiến lược không xuống được thực thi",["bsc","okr","hoshin"]],
 ["Có nút thắt hoặc lãng phí trong quy trình",["toc","lean","sixsigma"]],
 ["Cùng một vấn đề lặp lại",["rca","pdca"]],
 ["Rủi ro của doanh nghiệp",["coso","iso","bowtie"]],
 ["Vấn đề phức tạp, chưa rõ cấu trúc",["mece","first"]],
 ["Dẫn dắt một đợt thay đổi lớn",["kotter","stakeholder"]]
];
var ROAD = [
 {m:1,n:"Tư duy chiến lược",ids:["mece","pestel","porter","vrio"],dl:"Bản chẩn đoán chiến lược",ob:"Chia nhỏ vấn đề và đọc môi trường, ngành, nguồn lực của một doanh nghiệp.",ex:"Phân tích một ngành bạn chọn bằng cây vấn đề, PESTEL, Five Forces, VRIO.",as:"Chẩn đoán có bằng chứng, kết luận rõ, có hàm ý chiến lược."},
 {m:2,n:"Chiến lược doanh nghiệp",ids:["ptw","ansoff","valuechain"],dl:"Bản chiến lược công ty",ob:"Đưa ra lựa chọn chiến lược nhất quán và hướng tăng trưởng.",ex:"Viết một trang Playing to Win cho doanh nghiệp, so ba hướng Ansoff.",as:"Năm lựa chọn nhất quán, đánh đổi nêu rõ."},
 {m:3,n:"Quản trị tài chính",ids:["three","dupont","unit","npv"],dl:"Bản phân tích tài chính",ob:"Đọc sức khỏe tài chính, phân rã ROE, đánh giá unit economics và dự án.",ex:"Dựng mô hình 3 báo cáo đơn giản, phân rã ROE, tính NPV cho một dự án.",as:"Mô hình cân đối, giả định minh bạch, có độ nhạy."},
 {m:4,n:"Thiết kế tổ chức",ids:["7s","star","raci","rapid"],dl:"Bản thiết kế tổ chức",ob:"Chẩn đoán và thiết kế tổ chức, làm rõ vai trò và quyền quyết định.",ex:"Chẩn đoán 7S và lập ma trận RACI, RAPID cho 3 quyết định then chốt.",as:"Các yếu tố khớp chiến lược, vai trò rõ, không chồng chéo."},
 {m:5,n:"Quản lý thực thi",ids:["bsc","okr","hoshin","lean"],dl:"Hệ thống thực thi",ob:"Biến chiến lược thành chỉ tiêu, mục tiêu và nhịp cải tiến.",ex:"Vẽ strategy map, viết OKR một quý, vẽ bản đồ dòng giá trị một quy trình.",as:"Mục tiêu đo được, nối với chiến lược, có nhịp rà soát."},
 {m:6,n:"Quản trị & lãnh đạo",ids:["coso","iso","kotter","rca"],dl:"Bản thiết kế quản trị",ob:"Thiết lập quản trị rủi ro và dẫn dắt thay đổi.",ex:"Lập hồ sơ 10 rủi ro hàng đầu; làm RCA một sự cố; kế hoạch Kotter cho một thay đổi.",as:"Rủi ro có chủ sở hữu và biện pháp; nguyên nhân gốc được kiểm chứng."}
];
var TIERINFO = [
 {t:1,n:"Tầng 1 · Cốt lõi (15)",d:"Nền tảng cho mọi quyết định điều hành: tư duy có cấu trúc, đọc chiến lược, đọc tài chính, thiết kế tổ chức, đo lường, rủi ro. Mức kỳ vọng: giải thích và áp dụng vào case thực."},
 {t:2,n:"Tầng 2 · Nâng cao (13)",d:"Mở rộng sang tăng trưởng, vận hành chuyên sâu, thay đổi và chuẩn rủi ro. Mức kỳ vọng: biết chọn đúng công cụ và đánh giá giới hạn."},
 {t:3,n:"Tầng 3 · Chuyên biệt (9)",d:"Dùng theo ngữ cảnh. Mức kỳ vọng: biết khi nào dùng và nhờ chuyên gia."}
];
var SOURCES = [
 ["Harvard Business Review","https://hbr.org","Nguồn gốc của Five Forces, Ansoff, Balanced Scorecard, RAPID, Kotter, ZBB."],
 ["MIT Sloan Management Review","https://sloanreview.mit.edu","Nghiên cứu quản trị ứng dụng."],
 ["McKinsey & Company","https://www.mckinsey.com","7S, MECE, các bài về chiến lược và tổ chức."],
 ["Bain & Company","https://www.bain.com","RAPID và nghiên cứu về quyết định."],
 ["COSO","https://www.coso.org","Khung ERM chính thức."],
 ["ISO","https://www.iso.org","ISO 31000 (tiêu chuẩn có phí)."],
 ["The IIA","https://www.theiia.org","Three Lines Model."]
];

var BYID = {};
F.forEach(function(f,i){f.no=i+1;BYID[f.id]=f});

/* storage */
var KEY="efp-v1", P={};
function load(){try{var r=localStorage.getItem(KEY);if(r)P=JSON.parse(r)||{}}catch(e){P={}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}}
function pr(id){return P[id]||(P[id]={s:0,m:0,note:"",date:""})}
load();

var state={view:"library",sel:null,q:"",d:0,t:0,k:"",open:false};
var VIEWS=[["library","Thư viện"],["map","Bản đồ"],["roadmap","Lộ trình"],["progress","Tiến độ"],["sources","Nguồn"]];
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function fchip(id){var f=BYID[id];return '<button class="chip" data-go="'+id+'"><span class="dot" style="background:var(--'+DOM[f.d].c+')"></span>'+esc(f.n)+'</button>'}

function renderTabs(){
  document.getElementById("tabs").innerHTML=VIEWS.map(function(v){return '<button role="tab" aria-selected="'+(state.view===v[0])+'" data-view="'+v[0]+'">'+v[1]+'</button>'}).join("");
}
function filtered(){
  var q=state.q.trim().toLowerCase();
  return F.filter(function(f){
    if(state.d&&f.d!==state.d)return false;
    if(state.t&&f.t!==state.t)return false;
    if(state.k&&f.k!==state.k)return false;
    if(q&&(f.n+" "+f.w+" "+f.q+" "+f.o).toLowerCase().indexOf(q)<0)return false;
    return true;
  });
}
function listHTML(){
  var items=filtered();
  if(!items.length)return '<div class="empty">Không có framework phù hợp bộ lọc.</div>';
  return items.map(function(f){
    var s=pr(f.id).s;
    return '<button class="row" data-sel="'+f.id+'" aria-current="'+(state.sel===f.id)+'"><span class="num">'+f.no+'</span><span><span class="nm">'+esc(f.n)+'</span><br><span class="sub">'+DOM[f.d].n+' · '+TIER[f.t].split(" · ")[0]+'</span></span><span class="st s'+s+'">'+STATUS[s]+'</span></button>';
  }).join("");
}
function detailHTML(){
  var f=BYID[state.sel];
  if(!f)return '<div class="empty">Chọn một framework để xem chi tiết.</div>';
  var p=pr(f.id), dm=DOM[f.d];
  return '<button class="btn close" data-close="1">← Quay lại danh sách</button>'+
  '<div class="meta"><span class="badge tag-'+dm.c+'">'+dm.n+'</span><span class="badge">'+TIER[f.t]+'</span><span class="badge">'+KIND[f.k]+'</span></div>'+
  '<h2>'+f.no+'. '+esc(f.n)+'</h2>'+
  '<p class="origin">'+esc(f.o)+'</p>'+(f.u?'<p class="warn">⚠ Nguồn gốc còn tranh cãi hoặc chưa được đối chiếu.</p>':'')+
  '<div class="q"><b>Câu hỏi cốt lõi</b>'+esc(f.q)+'</div>'+
  '<h3>Là gì</h3><p>'+esc(f.w)+'</p>'+
  '<div class="cols"><div><h3>Thành phần</h3><ul>'+f.c.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul></div>'+
  '<div><h3>Cách dùng</h3><ol>'+f.s.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ol></div></div>'+
  '<h3>Đầu ra</h3><p>'+esc(f.out)+'</p>'+
  '<h3>Giới hạn cần nhớ</h3><p>'+esc(f.x)+'</p>'+
  '<h3>Dùng cùng với</h3><div class="rel">'+f.r.map(fchip).join("")+'</div>'+
  '<div class="track"><h3 style="margin-top:0">Tiến độ của tôi</h3>'+
  '<div class="seg" role="group" aria-label="Trạng thái">'+STATUS.map(function(s,i){return '<button data-status="'+i+'" aria-pressed="'+(p.s===i)+'">'+s+'</button>'}).join("")+'</div>'+
  '<div class="lv">Mức nắm vững: '+LEVEL[p.m]+'</div>'+
  '<div class="seg" role="group" aria-label="Mức nắm vững">'+[1,2,3,4,5].map(function(i){return '<button data-level="'+i+'" aria-pressed="'+(p.m===i)+'" title="'+LEVEL[i]+'">Mức '+i+'</button>'}).join("")+'</div>'+
  '<textarea id="note" placeholder="Ghi chú, bài tập đã làm, sản phẩm đã tạo…">'+esc(p.note||"")+'</textarea>'+
  (p.date?'<div class="lv">Cập nhật gần nhất: '+p.date+'</div>':'')+'</div>';
}
function renderLibrary(){
  var m=document.getElementById("view");
  var dchips=[0,1,2,3,4,5,6].map(function(i){return '<button class="chip" data-fd="'+i+'" aria-pressed="'+(state.d===i)+'">'+(i?DOM[i].n:"Tất cả")+'</button>'}).join("");
  var tchips=[0,1,2,3].map(function(i){return '<button class="chip" data-ft="'+i+'" aria-pressed="'+(state.t===i)+'">'+(i?TIER[i]:"Tất cả")+'</button>'}).join("");
  var kopts='<option value="">Mọi loại</option>'+Object.keys(KIND).map(function(k){return '<option value="'+k+'"'+(state.k===k?' selected':'')+'>'+KIND[k]+'</option>'}).join("");
  m.innerHTML='<h2 class="sec-title">Thư viện framework</h2><p class="lead">37 mục theo 6 lĩnh vực. Tìm theo tên hoặc lọc theo lĩnh vực, tầng ưu tiên, loại.</p>'+
  '<div class="toolbar"><input type="search" id="q" placeholder="Tìm theo tên, từ khóa…" value="'+esc(state.q)+'" aria-label="Tìm kiếm"><select id="kind" aria-label="Loại">'+kopts+'</select></div>'+
  '<div class="filters"><span class="lab">Lĩnh vực</span>'+dchips+'</div>'+
  '<div class="filters"><span class="lab">Tầng</span>'+tchips+'</div>'+
  '<div class="split"><div class="list" id="list">'+listHTML()+'</div><aside class="detail'+(state.open?' open':'')+'" id="detail">'+detailHTML()+'</aside></div>';
}
function refreshList(){var l=document.getElementById("list");if(l)l.innerHTML=listHTML()}
function refreshDetail(){var d=document.getElementById("detail");if(d){d.innerHTML=detailHTML();d.className="detail"+(state.open?" open":"")}}

function renderMap(){
  var m=document.getElementById("view");
  m.innerHTML='<h2 class="sec-title">Bản đồ quản trị doanh nghiệp</h2><p class="lead">Bảy giai đoạn của vòng quản trị. Đây không phải quy trình một chiều: các giai đoạn tác động qua lại, và ba trục bên dưới chạy xuyên suốt. Bấm vào framework để xem chi tiết.</p>'+
  '<div class="flow">'+STAGES.map(function(s,i){return '<section class="stage"><div class="no">Giai đoạn '+(i+1)+'</div><h3>'+s.n+'</h3><p class="ask">'+s.ask+'</p><div class="chips">'+s.ids.map(fchip).join("")+'</div>'+(s.note?'<p class="ask" style="margin-top:8px">'+s.note+'</p>':'')+'</section>'}).join("")+'</div>'+
  '<div class="cross"><div class="band"><h3>Quản trị rủi ro</h3><p>Chạy xuyên suốt từ chiến lược đến thực thi: COSO ERM, ISO 31000, Bowtie.</p></div><div class="band"><h3>Kỷ luật tài chính</h3><p>Mọi lựa chọn phải qua bài kiểm tra giá trị và dòng tiền: ba báo cáo, NPV, unit economics.</p></div><div class="band"><h3>Ra quyết định</h3><p>Cách suy nghĩ dùng ở mọi giai đoạn: MECE, First Principles, OODA, RCA.</p></div></div>'+
  '<h2 class="sec">Các vòng phản hồi chính</h2><ul class="loops">'+LOOPS.map(function(l){return '<li>'+l+'</li>'}).join("")+'</ul>'+
  '<h2 class="sec">Gặp vấn đề này thì dùng framework nào?</h2><div class="finder">'+FIND.map(function(x){return '<div class="find"><span class="t">'+x[0]+'</span>'+x[1].map(fchip).join("")+'</div>'}).join("")+'</div>';
}
function renderRoad(){
  var m=document.getElementById("view");
  m.innerHTML='<h2 class="sec-title">Lộ trình học 6 tháng</h2><p class="lead">Mỗi tháng một sản phẩm quản trị cụ thể. Ưu tiên học chủ động hơn đọc thụ động.</p>'+
  '<h2 class="sec" style="margin-top:6px">Tỷ lệ thời gian gợi ý</h2>'+
  '<div class="ratio"><div class="r1" style="flex:20">20% Tiếp thu</div><div class="r2" style="flex:30">30% Suy nghĩ, phân tích</div><div class="r3" style="flex:35">35% Áp dụng</div><div class="r4" style="flex:15">15% Nhìn lại</div></div>'+
  '<p class="lead" style="margin-bottom:6px">Mỗi buổi học gồm sáu bước:</p><ol class="sess" style="margin-bottom:20px"><li>Đặt ra một vấn đề quản trị.</li><li>Học khái niệm liên quan.</li><li>Gấp tài liệu, tự giải thích lại.</li><li>Áp dụng vào một case.</li><li>Tạo ra một sản phẩm quản trị.</li><li>Ghi lại bài học.</li></ol>'+
  '<div class="cards">'+ROAD.map(function(r){return '<section class="card"><div class="m">Tháng '+r.m+'</div><h3>'+r.n+'</h3><div class="rel">'+r.ids.map(fchip).join("")+'</div><dl><dt>Mục tiêu</dt><dd>'+r.ob+'</dd><dt>Thực hành</dt><dd>'+r.ex+'</dd><dt>Tuần học</dt><dd>Tuần 1: học khái niệm · Tuần 2: phân tích case · Tuần 3: áp dụng · Tuần 4: hoàn thiện sản phẩm và nhìn lại</dd><dt>Sản phẩm</dt><dd><b>'+r.dl+'</b></dd><dt>Tiêu chí</dt><dd>'+r.as+'</dd></dl></section>'}).join("")+'</div>'+
  '<h2 class="sec">Ba tầng ưu tiên</h2><div class="tiers">'+TIERINFO.map(function(t){var list=F.filter(function(f){return f.t===t.t});return '<section class="card"><h3>'+t.n+'</h3><p style="margin:0 0 10px;font-size:14px;color:var(--muted)">'+t.d+'</p><div class="rel">'+list.map(function(f){return fchip(f.id)}).join("")+'</div></section>'}).join("")+'</div>'+
  '<p class="lead" style="margin-top:12px">Lưu ý: đề bài gốc chưa xếp SWOT, RACI và First Principles vào tầng nào; ở đây SWOT và RACI ở Tầng 3, First Principles ở Tầng 2 (có thể đổi). Hoàn thành Tầng 1 là xây nền năng lực quản trị, không đồng nghĩa trở thành CEO.</p>';
}
function renderProgress(){
  var m=document.getElementById("view");
  var cnt=[0,0,0,0];F.forEach(function(f){cnt[pr(f.id).s]++});
  var score=0;F.forEach(function(f){score+=pr(f.id).m});
  var pct=Math.round(100*(cnt[1]*0.25+cnt[2]*0.6+cnt[3])/F.length);
  var groups=[1,2,3,0].map(function(s){var l=F.filter(function(f){return pr(f.id).s===s});if(!l.length||s===0)return '';return '<h2 class="sec">'+STATUS[s]+' ('+l.length+')</h2><div class="rel">'+l.map(function(f){return fchip(f.id)}).join("")+'</div>'}).join("");
  m.innerHTML='<h2 class="sec-title">Tiến độ học của tôi</h2><p class="lead">Cập nhật trạng thái và mức nắm vững ở trang chi tiết từng framework. Dữ liệu lưu trong trình duyệt này.</p>'+
  '<div class="kpis"><div class="kpi"><b>'+F.length+'</b><span>Tổng framework</span></div><div class="kpi"><b>'+cnt[1]+'</b><span>Đang học</span></div><div class="kpi"><b>'+cnt[2]+'</b><span>Đang thực hành</span></div><div class="kpi"><b>'+cnt[3]+'</b><span>Đã nắm vững</span></div><div class="kpi"><b>'+cnt[0]+'</b><span>Chưa học</span></div></div>'+
  '<div class="bar" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+pct+'%"></i></div><p class="lead" style="margin-top:6px;font-size:13px">Tiến độ quy đổi: '+pct+'% (Đang học 25%, Đang thực hành 60%, Đã nắm vững 100%).</p>'+
  groups+
  '<h2 class="sec">Sao lưu</h2><p class="lead" style="margin-bottom:8px">Sao chép dữ liệu để lưu vào ghi chú của bạn, hoặc dán dữ liệu cũ vào ô dưới rồi bấm Nhập.</p>'+
  '<textarea id="bk" placeholder="Dán dữ liệu sao lưu vào đây để nhập"></textarea><div class="tools"><button class="btn" data-act="export">Sao chép dữ liệu</button><button class="btn" data-act="import">Nhập dữ liệu</button><button class="btn" data-act="reset">Xóa toàn bộ tiến độ</button></div><p class="lead" id="bkmsg" style="margin-top:8px;font-size:13px"></p>';
}
function renderSources(){
  var m=document.getElementById("view");
  m.innerHTML='<h2 class="sec-title">Nguồn tham khảo</h2><p class="lead">Thứ tự ưu tiên khi kiểm chứng: ấn phẩm gốc của tác giả, tạp chí quản trị uy tín, các hãng tư vấn lớn, tổ chức chuẩn (COSO, ISO, IIA), giáo trình học thuật. Dưới đây là trang chủ của các nguồn chính, đối chiếu từng framework tại đó.</p>'+
  '<ul class="src">'+SOURCES.map(function(s){return '<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+s[0]+'</a>: '+s[2]+'</li>'}).join("")+'</ul>'+
  '<h2 class="sec">Sách nên có</h2><ul class="src"><li>Michael Porter, «Competitive Advantage» (1985).</li><li>A.G. Lafley, Roger Martin, «Playing to Win» (2013).</li><li>W. Chan Kim, Renée Mauborgne, «Blue Ocean Strategy» (2005).</li><li>Robert Kaplan, David Norton, «The Balanced Scorecard» (1996).</li><li>John Doerr, «Measure What Matters» (2018).</li><li>Eliyahu Goldratt, «The Goal» (1984).</li><li>John Kotter, «Leading Change» (1996).</li><li>Barbara Minto, «The Pyramid Principle».</li></ul>'+
  '<p class="lead" style="margin-top:14px">Danh sách trên cho biết nên đọc gì; năm xuất bản lấy theo thông tin phổ biến và nên kiểm tra lại trước khi trích dẫn.</p>';
}
function render(){
  renderTabs();
  var v=state.view;
  if(v==="library")renderLibrary();else if(v==="map")renderMap();else if(v==="roadmap")renderRoad();else if(v==="progress")renderProgress();else renderSources();
}
function setView(v,sel){
  state.view=v;
  if(sel){state.sel=sel;state.open=true}
  try{if(location.hash!=="#"+v)location.hash=v}catch(e){}
  render();window.scrollTo(0,0);
}

document.addEventListener("click",function(e){
  var t=e.target.closest("button");if(!t)return;
  if(t.dataset.view){state.open=false;setView(t.dataset.view);return}
  if(t.dataset.go){state.view="library";state.sel=t.dataset.go;state.open=true;state.d=0;state.t=0;state.k="";state.q="";try{location.hash="library"}catch(x){}render();window.scrollTo(0,0);return}
  if(t.dataset.sel){state.sel=t.dataset.sel;state.open=true;refreshList();refreshDetail();var d=document.getElementById("detail");if(d)d.scrollTop=0;return}
  if(t.dataset.close){state.open=false;refreshDetail();return}
  if(t.dataset.fd!==undefined){state.d=+t.dataset.fd;renderLibrary();return}
  if(t.dataset.ft!==undefined){state.t=+t.dataset.ft;renderLibrary();return}
  if(t.dataset.status!==undefined&&state.sel){var p=pr(state.sel);p.s=+t.dataset.status;p.date=new Date().toISOString().slice(0,10);save();refreshList();refreshDetail();return}
  if(t.dataset.level!==undefined&&state.sel){var p2=pr(state.sel);var lv=+t.dataset.level;p2.m=(p2.m===lv?0:lv);p2.date=new Date().toISOString().slice(0,10);save();refreshDetail();return}
  if(t.dataset.act){
    var msg=document.getElementById("bkmsg");
    if(t.dataset.act==="export"){
      var txt=JSON.stringify(P);
      var ta=document.getElementById("bk");ta.value=txt;
      var done=function(){msg.textContent="Đã sao chép. Nếu chưa thấy, hãy chọn nội dung trong ô và sao chép thủ công."};
      try{navigator.clipboard.writeText(txt).then(done,function(){ta.select();msg.textContent="Hãy sao chép nội dung đã chọn trong ô."})}catch(x){ta.select();msg.textContent="Hãy sao chép nội dung đã chọn trong ô."}
    }else if(t.dataset.act==="import"){
      try{var o=JSON.parse(document.getElementById("bk").value);if(o&&typeof o==="object"){P=o;save();renderProgress();document.getElementById("bkmsg").textContent="Đã nhập dữ liệu."}}catch(x){msg.textContent="Dữ liệu không hợp lệ."}
    }else if(t.dataset.act==="reset"){
      if(t.dataset.sure){P={};save();renderProgress()}else{t.dataset.sure="1";t.textContent="Bấm lần nữa để xác nhận xóa"}
    }
  }
});
document.addEventListener("input",function(e){
  var t=e.target;
  if(t.id==="q"){state.q=t.value;refreshList()}
  else if(t.id==="note"&&state.sel){var p=pr(state.sel);p.note=t.value;save()}
});
document.addEventListener("change",function(e){if(e.target.id==="kind"){state.k=e.target.value;refreshList()}});
window.addEventListener("hashchange",function(){var h=location.hash.replace("#","");if(h&&h!==state.view&&VIEWS.some(function(v){return v[0]===h})){state.view=h;state.open=false;render()}});

(function init(){
  var h="";try{h=location.hash.replace("#","")}catch(e){}
  if(VIEWS.some(function(v){return v[0]===h}))state.view=h;
  state.sel="porter";
  render();
})();
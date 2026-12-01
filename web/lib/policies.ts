// Nội dung quy chế & chính sách của sàn (theo Luật TMĐT và NĐ 248/2026/NĐ-CP).
// Các mục đánh dấu CONFIRM là thông số kinh doanh, chủ sàn cần rà soát trước khi nộp lại hồ sơ.

export const COMPANY = {
  name: 'Công ty TNHH Công nghệ và Dịch vụ NINOTEK',
  taxCode: '4101435597',
  address: '80 Lê Công Miễn, Phường Quy Nhơn Nam, Tỉnh Gia Lai, Việt Nam',
  representative: 'Lê Trung Hiếu',
  position: 'Giám đốc',
  email: 'hotro@tattantat.vn',
  phone: '(0256) 35779 888',
  domain: 'www.tattantat.vn',
};

export type PolicySection = { h?: string; p?: string[]; ul?: string[] };
export type Policy = { slug: string; href: string; title: string; subtitle: string; description: string; sections: PolicySection[] };

const C = COMPANY;

const regulations: Policy = {
  slug: 'regulations', href: '/regulations',
  title: 'Quy chế hoạt động Sàn TMĐT Tất Tần Tật',
  subtitle: 'Áp dụng cho mọi thành viên sử dụng website và ứng dụng Tất Tần Tật',
  description: 'Quy chế hoạt động của Sàn Thương mại Điện tử Tất Tần Tật (www.tattantat.vn): thông tin chủ quản, quyền và trách nhiệm các bên, quy trình giao dịch, kiểm soát nội dung, giải quyết tranh chấp.',
  sections: [
    { h: 'I. Thông tin chủ quản sàn', ul: [
      `Tên thương nhân: ${C.name}.`,
      `Mã số doanh nghiệp / mã số thuế: ${C.taxCode}.`,
      `Địa chỉ trụ sở: ${C.address}.`,
      `Người đại diện theo pháp luật: ${C.representative} - ${C.position}.`,
      `Email: ${C.email}. Điện thoại: ${C.phone}.`,
      `Tên miền: ${C.domain}; ứng dụng di động Tất Tần Tật trên App Store và Google Play.`,
    ] },
    { h: 'II. Nguyên tắc chung', p: [
      'Tất Tần Tật là sàn thương mại điện tử dạng rao vặt, cung cấp môi trường trực tuyến để cá nhân, thương nhân đăng tin, tìm kiếm, trao đổi và giao dịch hàng hóa, dịch vụ hợp pháp. Chủ quản sàn không phải là bên bán hàng, không sở hữu hàng hóa do thành viên đăng bán, trừ khi tin đăng ghi rõ.',
      'Quy chế này, cùng Điều khoản sử dụng, Chính sách bảo mật và các chính sách liên quan được công bố trên website, là một phần của thỏa thuận giữa chủ quản sàn và thành viên. Thành viên đăng ký tài khoản hoặc sử dụng dịch vụ nghĩa là đã đọc, hiểu và đồng ý với các nội dung này.',
      'Hoạt động trên sàn tuân thủ pháp luật Việt Nam, gồm Luật Thương mại điện tử, Luật Bảo vệ quyền lợi người tiêu dùng, Luật An ninh mạng, quy định về bảo vệ dữ liệu cá nhân và các văn bản hướng dẫn.',
    ] },
    { h: 'III. Điều kiện trở thành thành viên', ul: [
      'Cá nhân từ đủ 18 tuổi, có năng lực hành vi dân sự đầy đủ; hoặc tổ chức, hộ kinh doanh, doanh nghiệp được thành lập hợp pháp.',
      'Đăng ký tài khoản bằng email hoặc đăng nhập qua tài khoản Google/Facebook, xác minh số điện thoại bằng mã OTP, cung cấp thông tin chính xác và cập nhật khi có thay đổi.',
      'Người bán là thương nhân phải cung cấp đủ thông tin định danh theo quy định (tên, mã số thuế hoặc số giấy phép, địa chỉ, thông tin liên hệ) khi được chủ quản sàn yêu cầu và chịu trách nhiệm về tính chính xác của thông tin đó.',
      'Mỗi cá nhân chỉ được sử dụng tài khoản của mình, tự bảo mật thông tin đăng nhập và chịu trách nhiệm về mọi hoạt động phát sinh từ tài khoản.',
    ] },
    { h: 'IV. Quyền và trách nhiệm của chủ quản sàn', ul: [
      'Cung cấp, duy trì ổn định nền tảng, bảo đảm an toàn thông tin và dữ liệu của thành viên theo Chính sách bảo mật.',
      'Kiểm duyệt tin đăng bằng hệ thống tự động kết hợp rà soát thủ công; từ chối, ẩn hoặc gỡ tin vi phạm; khóa tài khoản vi phạm nghiêm trọng hoặc tái phạm.',
      'Tiếp nhận và xử lý khiếu nại, báo cáo vi phạm theo Chính sách giải quyết khiếu nại; phối hợp cơ quan nhà nước có thẩm quyền khi có yêu cầu hợp pháp.',
      'Lưu trữ thông tin giao dịch, nhật ký hệ thống theo thời hạn pháp luật quy định; cung cấp công cụ đánh giá, báo cáo vi phạm cho người dùng.',
      'Chủ quản sàn không bảo đảm chất lượng hàng hóa của người bán, nhưng chịu trách nhiệm theo quy định khi biết hoặc buộc phải biết về nội dung vi phạm mà không gỡ bỏ kịp thời.',
    ] },
    { h: 'V. Quyền và trách nhiệm của người bán', ul: [
      'Đăng tin trung thực: tiêu đề, mô tả, hình ảnh, giá, tình trạng, nguồn gốc, xuất xứ phải đúng thực tế; không đăng hàng hóa, dịch vụ bị cấm hoặc hạn chế kinh doanh (xem Quy định đăng tin).',
      'Chịu trách nhiệm về hàng hóa, giá bán, chất lượng, bảo hành, hóa đơn chứng từ và nghĩa vụ thuế theo quy định pháp luật.',
      'Giao hàng đúng mô tả, đúng thời hạn đã cam kết; hỗ trợ đổi trả, hoàn tiền theo Chính sách đổi trả và hoàn tiền.',
      'Phản hồi người mua kịp thời; không dùng nền tảng để lừa đảo, thao túng giá, đánh giá ảo hoặc lôi kéo giao dịch ngoài nền tảng nhằm né tránh cơ chế bảo vệ người mua.',
      'Thanh toán đầy đủ các khoản phí dịch vụ (nếu có) theo Chính sách ưu tiên hiển thị và gói dịch vụ.',
    ] },
    { h: 'VI. Quyền và trách nhiệm của người mua', ul: [
      'Tìm hiểu kỹ thông tin tin đăng, hỏi rõ người bán trước khi giao dịch; kiểm tra hàng khi nhận.',
      'Thanh toán đúng thỏa thuận; xác nhận đã nhận hàng hoặc khiếu nại đúng thời hạn trên hệ thống.',
      'Được bảo vệ quyền lợi theo cơ chế thanh toán đảm bảo, Chính sách đổi trả - hoàn tiền và Chính sách giải quyết khiếu nại.',
      'Không đăng thông tin sai sự thật, không lạm dụng khiếu nại hoặc đánh giá để gây thiệt hại cho người bán.',
    ] },
    { h: 'VII. Quy trình giao dịch', ul: [
      'Bước 1: Người bán tạo tin đăng bằng biểu mẫu trên website/ứng dụng và gửi đăng.',
      'Bước 2: Hệ thống kiểm duyệt kiểm tra nội dung và duyệt hiển thị; tin vi phạm bị từ chối kèm lý do.',
      'Bước 3: Người mua tìm kiếm, xem chi tiết tin đăng, trao đổi với người bán qua tin nhắn nội bộ.',
      'Bước 4: Hai bên thống nhất giá, phương thức thanh toán và giao nhận. Người mua có thể đặt hàng trên hệ thống với thanh toán đảm bảo hoặc thanh toán khi nhận hàng (COD) nếu người bán hỗ trợ.',
      'Bước 5: Người bán giao hàng; người mua kiểm tra và xác nhận đã nhận hàng. Tiền (nếu thanh toán online) được chuyển cho người bán sau khi xác nhận hoặc khi hết thời hạn tự động hoàn tất.',
      'Bước 6: Hai bên có thể đánh giá lẫn nhau; khi phát sinh vấn đề, gửi khiếu nại theo Chính sách giải quyết khiếu nại.',
    ] },
    { h: 'VIII. Kiểm soát nội dung và xử lý vi phạm', ul: [
      'Mọi tin đăng đều qua kiểm duyệt tự động; người dùng có thể báo cáo tin vi phạm bằng nút "Báo cáo vi phạm" trên tin đăng.',
      'Tin đăng vi phạm bị ẩn hoặc gỡ; tùy mức độ, tài khoản bị cảnh báo, hạn chế đăng tin, tạm khóa hoặc khóa vĩnh viễn.',
      'Hành vi có dấu hiệu vi phạm pháp luật được lưu bằng chứng và có thể chuyển cho cơ quan chức năng.',
      'Thành viên có quyền phản hồi, khiếu nại quyết định xử lý qua kênh hỗ trợ; chủ quản sàn xem xét và trả lời.',
    ] },
    { h: 'IX. Bảo vệ thông tin cá nhân', p: ['Việc thu thập, sử dụng, lưu trữ và bảo vệ dữ liệu cá nhân được thực hiện theo Chính sách bảo mật thông tin công bố tại /privacy.'] },
    { h: 'X. Giải quyết tranh chấp', p: [
      'Tranh chấp giữa thành viên với nhau ưu tiên giải quyết bằng thương lượng, hòa giải với sự hỗ trợ của chủ quản sàn theo Chính sách giải quyết khiếu nại. Nếu không thành, các bên có quyền yêu cầu cơ quan có thẩm quyền hoặc Tòa án nơi bị đơn cư trú/đặt trụ sở giải quyết theo pháp luật Việt Nam.',
    ] },
    { h: 'XI. Hiệu lực và sửa đổi', p: [
      'Quy chế có hiệu lực kể từ ngày công bố trên website. Khi sửa đổi, chủ quản sàn công bố nội dung mới trên website và thông báo cho thành viên; thành viên tiếp tục sử dụng dịch vụ nghĩa là chấp nhận nội dung sửa đổi.',
    ] },
  ],
};

const privacy: Policy = {
  slug: 'privacy', href: '/privacy',
  title: 'Chính sách bảo mật thông tin',
  subtitle: 'Áp dụng cho toàn bộ thành viên trên www.tattantat.vn và ứng dụng Tất Tần Tật',
  description: 'Chính sách bảo vệ dữ liệu cá nhân trên Tất Tần Tật: mục đích, phạm vi thu thập, thời hạn lưu trữ, biện pháp bảo mật, quyền của chủ thể dữ liệu và cách khiếu nại.',
  sections: [
    { p: [`${C.name} (sau đây gọi là "Tất Tần Tật") cam kết bảo vệ dữ liệu cá nhân của người dùng theo Luật Bảo vệ dữ liệu cá nhân, Luật An ninh mạng và các quy định pháp luật Việt Nam.`] },
    { h: '1. Mục đích thu thập', ul: [
      'Tạo và quản lý tài khoản, xác minh danh tính, bảo đảm an toàn giao dịch.',
      'Hiển thị tin đăng, kết nối người mua - người bán, xử lý đơn hàng, thanh toán, giao nhận.',
      'Hiển thị sản phẩm gần bạn (khi bạn cấp quyền vị trí), gửi thông báo, gợi ý nội dung phù hợp.',
      'Phòng chống gian lận, giải quyết khiếu nại, thực hiện nghĩa vụ pháp lý và yêu cầu của cơ quan nhà nước.',
      'Cải thiện chất lượng dịch vụ, thống kê, nghiên cứu ở dạng dữ liệu tổng hợp.',
    ] },
    { h: '2. Phạm vi thông tin thu thập', ul: [
      'Thông tin tài khoản: họ tên, email, số điện thoại, ảnh đại diện, mật khẩu (lưu dạng mã hóa một chiều).',
      'Thông tin giao dịch: tin đăng, đơn hàng, lịch sử thanh toán, tin nhắn trên nền tảng, đánh giá, khiếu nại.',
      'Thông tin vị trí (khi bạn cấp quyền), thông tin thiết bị, địa chỉ IP, nhật ký truy cập, cookie.',
      'Dữ liệu định danh (CCCD/CMND, ảnh giấy tờ, ảnh chân dung) chỉ thu thập khi bạn chủ động xác minh tài khoản: số giấy tờ lưu dạng mã hóa một chiều kèm 4 số cuối; ảnh lưu ở kho riêng tư, chỉ quản trị viên phụ trách xác minh được xem qua liên kết có thời hạn ngắn.',
    ] },
    { h: '3. Phạm vi sử dụng và chia sẻ', ul: [
      'Tất Tần Tật không bán dữ liệu cá nhân. Dữ liệu chỉ được chia sẻ trong các trường hợp: có sự đồng ý của bạn; cần thiết để thực hiện giao dịch (ví dụ cung cấp tên, địa chỉ nhận hàng cho người bán/đơn vị vận chuyển); đối tác xử lý dữ liệu thay mặt Tất Tần Tật (lưu trữ, thanh toán, gửi thông báo) theo hợp đồng bảo mật; hoặc theo yêu cầu bằng văn bản của cơ quan nhà nước có thẩm quyền.',
      'Cơ chế bảo vệ khép kín: số điện thoại, email và địa chỉ chính xác của thành viên không công khai trên giao diện và API công khai.',
    ] },
    { h: '4. Thời gian lưu trữ', ul: [
      'Dữ liệu tài khoản được lưu trong suốt thời gian tài khoản hoạt động. Khi bạn xóa tài khoản, dữ liệu cá nhân được xóa hoặc ẩn danh hóa trong thời hạn hợp lý (tối đa 30 ngày), trừ dữ liệu pháp luật yêu cầu phải lưu.', // CONFIRM
      'Dữ liệu giao dịch, nhật ký hệ thống được lưu tối thiểu theo thời hạn pháp luật quy định (thông thường tối thiểu 5 năm đối với dữ liệu giao dịch).', // CONFIRM
      'Ảnh giấy tờ định danh được xóa sau khi hoàn tất xác minh hoặc khi bạn yêu cầu, trừ trường hợp đang có khiếu nại, tranh chấp.', // CONFIRM
      'Mã OTP chỉ có hiệu lực 5 phút.',
    ] },
    { h: '5. Đơn vị xử lý dữ liệu', p: [`${C.name}, địa chỉ ${C.address}. Email: ${C.email}. Điện thoại: ${C.phone}. Tất Tần Tật có thể sử dụng nhà cung cấp hạ tầng đám mây, thanh toán, gửi email/thông báo, bản đồ làm bên xử lý dữ liệu, có nghĩa vụ bảo mật tương đương.`] },
    { h: '6. Biện pháp bảo đảm an toàn', ul: [
      'Mã hóa kết nối HTTPS; mật khẩu và số giấy tờ lưu dạng băm một chiều; kho ảnh định danh, tệp riêng tư dùng liên kết có thời hạn ngắn.',
      'Phân quyền truy cập nội bộ theo nguyên tắc tối thiểu, ghi nhật ký thao tác của quản trị viên.',
      'Kiểm soát truy cập, giám sát bất thường, sao lưu dữ liệu định kỳ.',
      'Khi xảy ra sự cố lộ lọt dữ liệu, Tất Tần Tật thông báo cho cơ quan có thẩm quyền và người dùng bị ảnh hưởng theo quy định.',
    ] },
    { h: '7. Quyền của bạn', ul: [
      'Quyền được biết, đồng ý hoặc không đồng ý, rút lại sự đồng ý xử lý dữ liệu.',
      'Quyền truy cập, xem, chỉnh sửa thông tin cá nhân ngay trong Tài khoản; yêu cầu cung cấp bản sao dữ liệu.',
      'Quyền yêu cầu xóa dữ liệu, hạn chế xử lý, phản đối xử lý; xóa tài khoản tại trang Xóa tài khoản (/xoa-tai-khoan).',
      'Bật/tắt từng nhóm thông báo tại Tài khoản → Cài đặt thông báo; xóa tìm kiếm đã lưu bất kỳ lúc nào; tắt quyền vị trí trong cài đặt thiết bị.',
      `Để thực hiện quyền, gửi yêu cầu tới ${C.email}. Tất Tần Tật xác minh danh tính người yêu cầu và phản hồi trong vòng 7 ngày làm việc.`, // CONFIRM
    ] },
    { h: '8. Cookie và công nghệ tương tự', p: ['Website dùng cookie và bộ nhớ cục bộ để duy trì đăng nhập, ghi nhớ tùy chọn và thống kê truy cập. Bạn có thể tắt cookie trong trình duyệt, nhưng một số tính năng có thể không hoạt động.'] },
    { h: '9. Khiếu nại về dữ liệu cá nhân', p: [`Nếu cho rằng quyền riêng tư bị xâm phạm, bạn gửi phản ánh tới ${C.email} hoặc gọi ${C.phone}. Tất Tần Tật tiếp nhận, phản hồi ban đầu trong 3 ngày làm việc và giải quyết trong tối đa 15 ngày. Bạn cũng có quyền khiếu nại, tố cáo với cơ quan nhà nước có thẩm quyền.`] }, // CONFIRM
  ],
};

const disputes: Policy = {
  slug: 'dispute-resolution', href: '/dispute-resolution',
  title: 'Chính sách tiếp nhận và giải quyết khiếu nại',
  subtitle: 'Bảo đảm quyền lợi chính đáng cho người mua và người bán',
  description: 'Quy trình, kênh tiếp nhận, thời hạn xử lý khiếu nại và tranh chấp trên sàn Tất Tần Tật.',
  sections: [
    { p: ['Tất Tần Tật ưu tiên thương lượng, hòa giải giữa các bên, giữ gìn uy tín và niềm tin của thành viên. Chính sách này áp dụng cho khiếu nại về tin đăng, đơn hàng, thanh toán, tài khoản và các hành vi vi phạm trên sàn.'] },
    { h: '1. Kênh tiếp nhận khiếu nại', ul: [
      'Trực tuyến trong hệ thống: nút "Báo cáo vi phạm" trên tin đăng; mục Đơn hàng → chọn đơn → "Khiếu nại".',
      `Email: ${C.email}.`,
      `Điện thoại CSKH: ${C.phone}.`,
      `Trực tiếp tại trụ sở: ${C.address}, trong giờ hành chính.`,
      'Mẫu liên hệ trực tuyến tại trang /contact.',
    ] },
    { h: '2. Thông tin cần cung cấp', ul: ['Họ tên, thông tin liên hệ, mã đơn hàng hoặc đường dẫn tin đăng liên quan.', 'Mô tả sự việc, yêu cầu mong muốn.', 'Bằng chứng (hình ảnh, video, tin nhắn, chứng từ thanh toán) nếu có.'] },
    { h: '3. Thời hạn xử lý', ul: [
      'Khiếu nại về đơn hàng: người mua gửi trong lúc đơn đang giao, đã giao hoặc trong 7 ngày sau khi hoàn tất.', // CONFIRM
      'Phản hồi xác nhận đã tiếp nhận: trong vòng 24 giờ.', // CONFIRM
      'Xử lý, xác minh và thông báo kết quả: tối đa 3 ngày làm việc đối với khiếu nại thông thường; tối đa 15 ngày làm việc đối với vụ việc phức tạp cần xác minh với nhiều bên hoặc cơ quan chức năng.', // CONFIRM
      'Báo cáo tin vi phạm (hàng cấm, lừa đảo, nội dung vi phạm): xem xét và xử lý trong vòng 24 giờ.', // CONFIRM
    ] },
    { h: '4. Quy trình xử lý', ul: [
      'Bước 1 - Tiếp nhận: ghi nhận khiếu nại, cấp mã hồ sơ và thông báo cho các bên.',
      'Bước 2 - Xác minh: kiểm tra dữ liệu tin đăng, lịch sử trao đổi, thanh toán và bằng chứng; yêu cầu các bên bổ sung nếu cần.',
      'Bước 3 - Hòa giải: ưu tiên để hai bên thỏa thuận (đổi hàng, hoàn tiền một phần, giảm giá...).',
      'Bước 4 - Quyết định: nếu không hòa giải được, Tất Tần Tật căn cứ bằng chứng để quyết định hoàn tiền toàn bộ, hoàn tiền một phần hoặc từ chối khiếu nại; có thể áp dụng biện pháp với tài khoản vi phạm (cảnh báo, hạn chế, khóa).',
      'Bước 5 - Thông báo: gửi kết quả cho cả hai bên qua thông báo trong ứng dụng/email; lưu hồ sơ phục vụ đối chiếu sau này.',
    ] },
    { h: '5. Khiếu nại đơn hàng thanh toán online', ul: [
      'Khi đơn ở trạng thái "Đang khiếu nại", tiền thanh toán online được giữ lại và không chuyển cho người bán cho đến khi có kết quả.',
      'Hai bên trao đổi và bổ sung bằng chứng ngay trong khung khiếu nại.',
      'Kết quả hoàn tiền thực hiện theo Chính sách đổi trả và hoàn tiền.',
    ] },
    { h: '6. Công cụ hỗ trợ', p: ['Hệ thống lưu lịch sử tin nhắn, trạng thái đơn hàng, giao dịch thanh toán và nhật ký xử lý làm căn cứ giải quyết; thành viên theo dõi tiến trình trong mục Đơn hàng và Thông báo.'] },
    { h: '7. Khi không đồng ý với kết quả', p: ['Thành viên có thể gửi yêu cầu xem xét lại trong 7 ngày kể từ khi nhận kết quả, hoặc yêu cầu cơ quan quản lý nhà nước, tổ chức bảo vệ người tiêu dùng, trọng tài hoặc Tòa án có thẩm quyền giải quyết theo pháp luật.'] }, // CONFIRM
  ],
};

const conditions: Policy = {
  slug: 'dieu-kien-han-che', href: '/chinh-sach/dieu-kien-han-che',
  title: 'Điều kiện và hạn chế cung cấp dịch vụ',
  subtitle: 'Điều kiện sử dụng và các trường hợp hạn chế, tạm ngừng dịch vụ',
  description: 'Điều kiện, hạn chế về đối tượng, khu vực, thời gian, số lượng và các trường hợp tạm ngừng dịch vụ trên Tất Tần Tật.',
  sections: [
    { h: '1. Điều kiện sử dụng dịch vụ', ul: ['Người dùng đủ 18 tuổi trở lên, có năng lực hành vi dân sự; tổ chức, doanh nghiệp thành lập hợp pháp.', 'Có tài khoản đã xác minh số điện thoại; cung cấp thông tin trung thực.', 'Hàng hóa, dịch vụ đăng bán được phép kinh doanh theo pháp luật và không thuộc danh mục cấm tại Quy định đăng tin.', 'Có thiết bị kết nối Internet; sử dụng website hoặc ứng dụng Tất Tần Tật phiên bản được hỗ trợ.'] },
    { h: '2. Hạn chế về đối tượng', ul: ['Người chưa đủ 18 tuổi không được tự đăng ký tài khoản bán hàng.', 'Tài khoản đã bị khóa vì vi phạm nghiêm trọng không được đăng ký lại.', 'Một số danh mục (xe, bất động sản, thú cưng, hàng cần giấy phép...) có thể yêu cầu xác minh danh tính hoặc thông tin bổ sung.'] },
    { h: '3. Hạn chế về khu vực', p: ['Dịch vụ cung cấp trên toàn lãnh thổ Việt Nam. Phạm vi giao hàng, vận chuyển do người bán và đơn vị vận chuyển thỏa thuận; một số tin đăng chỉ giao dịch trực tiếp trong khu vực nhất định theo mô tả của người bán.'] },
    { h: '4. Hạn chế về thời gian và số lượng', ul: ['Tin đăng có thời hạn hiển thị; hết hạn cần gia hạn hoặc đăng lại.', 'Mỗi tài khoản có hạn mức tin đăng miễn phí; vượt hạn mức cần mua gói dịch vụ (xem Chính sách ưu tiên hiển thị).', 'Hệ thống giới hạn số lượng tin đăng, tin nhắn, khiếu nại trong một khoảng thời gian để chống thư rác và lạm dụng.', 'Giới hạn dung lượng, số lượng ảnh/video cho mỗi tin đăng theo hướng dẫn trên biểu mẫu đăng tin.'] }, // CONFIRM
    { h: '5. Các trường hợp tạm ngừng hoặc chấm dứt dịch vụ', ul: ['Tài khoản vi phạm quy chế, đăng hàng cấm, lừa đảo hoặc gây hại người dùng khác.', 'Theo yêu cầu bằng văn bản của cơ quan nhà nước có thẩm quyền.', 'Có dấu hiệu tài khoản bị chiếm đoạt hoặc giao dịch bất thường, tạm khóa để bảo vệ thành viên.', 'Bảo trì, nâng cấp hệ thống hoặc sự cố kỹ thuật, bất khả kháng; Tất Tần Tật cố gắng thông báo trước khi có thể.'] },
    { h: '6. Liên hệ', p: [`Mọi thắc mắc về điều kiện, hạn chế dịch vụ, vui lòng liên hệ ${C.email} hoặc ${C.phone}.`] },
  ],
};

const payment: Policy = {
  slug: 'thanh-toan', href: '/chinh-sach/thanh-toan',
  title: 'Chính sách thanh toán',
  subtitle: 'Các phương thức thanh toán và cơ chế bảo vệ người mua',
  description: 'Phương thức thanh toán, thanh toán đảm bảo, ví Tất Tần Tật, hoàn tiền và hóa đơn trên Tất Tần Tật.',
  sections: [
    { h: '1. Phương thức thanh toán', ul: ['Thanh toán khi nhận hàng (COD) hoặc giao dịch trực tiếp giữa hai bên, nếu người bán hỗ trợ.', 'Thanh toán online qua mã QR/chuyển khoản ngân hàng theo nội dung hệ thống cung cấp.', 'Ví Tất Tần Tật: nạp tiền bằng QR/chuyển khoản, dùng số dư để mua gói dịch vụ và thanh toán theo hướng dẫn trên hệ thống.'] },
    { h: '2. Thanh toán đảm bảo', ul: ['Khi người mua chọn thanh toán online, tiền được Tất Tần Tật giữ lại và chỉ chuyển vào ví người bán sau khi người mua xác nhận đã nhận hàng.', 'Nếu người mua không xác nhận và không khiếu nại, đơn được tự động hoàn tất sau 3 ngày kể từ khi đơn ở trạng thái đã giao; tiền được ghi vào ví người bán.', 'Nếu người bán không giao hàng trong 5 ngày kể từ khi đơn được thanh toán, đơn bị hủy và tiền được hoàn cho người mua.', 'Giao dịch online không hoàn tất trong 30 phút sẽ bị đóng; đơn chưa xác nhận bị hủy.', 'Đơn COD do người bán xác nhận hoàn tất sau khi đã thu đủ tiền.'] },
    { h: '3. Giá và phí', ul: ['Giá hiển thị trên tin đăng do người bán quyết định, bằng đồng Việt Nam, người bán chịu trách nhiệm về tính chính xác.', 'Đăng tin cơ bản miễn phí. Các dịch vụ trả phí (gói người bán, đẩy tin, tin nổi bật) được niêm yết giá công khai trước khi mua.', 'Tất Tần Tật không thu thêm khoản phí ẩn của người mua ngoài các khoản hiển thị trước khi thanh toán.'] },
    { h: '4. Hoàn tiền', p: ['Việc hoàn tiền thực hiện về phương thức thanh toán ban đầu hoặc tài khoản do người mua cung cấp; thời gian hoàn phụ thuộc cổng thanh toán và ngân hàng. Chi tiết xem Chính sách đổi trả và hoàn tiền.'] },
    { h: '5. Hóa đơn, chứng từ', p: ['Người bán chịu trách nhiệm xuất hóa đơn, chứng từ cho hàng hóa khi pháp luật yêu cầu. Hóa đơn cho dịch vụ trả phí của Tất Tần Tật được cung cấp theo yêu cầu qua email hỗ trợ.'] },
    { h: '6. An toàn thanh toán', ul: ['Thông tin thẻ/tài khoản do cổng thanh toán, ngân hàng xử lý, Tất Tần Tật không lưu số thẻ đầy đủ.', 'Chỉ thanh toán trong hệ thống hoặc theo nội dung chuyển khoản do hệ thống cung cấp. Cảnh giác với yêu cầu chuyển tiền ngoài nền tảng.', 'Phát hiện giao dịch bất thường, liên hệ ngay bộ phận hỗ trợ.'] },
  ],
};

const ranking: Policy = {
  slug: 'uu-tien-hien-thi', href: '/chinh-sach/uu-tien-hien-thi',
  title: 'Chính sách ưu tiên hiển thị',
  subtitle: 'Cách sắp xếp kết quả và các dịch vụ trả phí giúp tin đăng nổi bật',
  description: 'Tiêu chí xếp hạng, hiển thị tin đăng và quy định về dịch vụ tin nổi bật, đẩy tin trả phí trên Tất Tần Tật.',
  sections: [
    { h: '1. Nguyên tắc hiển thị', p: ['Kết quả tìm kiếm và danh sách tin đăng được sắp xếp theo mức độ phù hợp với từ khóa, danh mục, khoảng cách, thời điểm đăng và chất lượng tin đăng (đầy đủ ảnh, mô tả, uy tín người bán). Tất Tần Tật cố gắng bảo đảm kết quả khách quan, không thiên vị.'] },
    { h: '2. Dịch vụ ưu tiên hiển thị trả phí', ul: ['Gói người bán: tăng hạn mức tin và quyền lợi theo từng gói.', 'Đẩy tin: đưa tin đăng lên vị trí mới trong danh sách trong một khoảng thời gian.', 'Tin nổi bật/VIP: hiển thị ở khu vực nổi bật, gắn nhãn rõ ràng.', 'Giá, thời hạn, quyền lợi từng gói được niêm yết tại trang Gói dịch vụ (/goi-dich-vu) trước khi mua.'] },
    { h: '3. Phân biệt tin trả phí', p: ['Tin đăng được ưu tiên do trả phí luôn được gắn nhãn (ví dụ "Tin nổi bật", "VIP") để người dùng phân biệt với kết quả tự nhiên.'] },
    { h: '4. Điều kiện áp dụng', ul: ['Chỉ áp dụng cho tin đăng hợp lệ đã được duyệt.', 'Tin vi phạm quy chế bị gỡ thì dịch vụ ưu tiên chấm dứt và không được hoàn phí nếu lỗi thuộc về người bán.', 'Cấm dùng thủ thuật gian lận để tăng thứ hạng (đăng trùng lặp, đánh giá ảo, tương tác giả).'] },
    { h: '5. Hoàn phí', p: ['Nếu dịch vụ không được cung cấp do lỗi hệ thống của Tất Tần Tật, phần phí tương ứng được hoàn lại hoặc cộng bù thời hạn. Chi tiết xem Chính sách chấm dứt dịch vụ và hoàn tiền.'] },
  ],
};

const shipping: Policy = {
  slug: 'giao-hang', href: '/chinh-sach/giao-hang',
  title: 'Chính sách giao hàng',
  subtitle: 'Hình thức, thời hạn và trách nhiệm trong giao nhận hàng hóa',
  description: 'Chính sách giao nhận hàng hóa trên Tất Tần Tật: hình thức, phí, thời hạn, kiểm tra hàng và rủi ro vận chuyển.',
  sections: [
    { h: '1. Vai trò của các bên', p: ['Người bán chịu trách nhiệm đóng gói và giao hàng cho người mua; Tất Tần Tật là nền tảng kết nối và không trực tiếp vận chuyển, trừ khi có thông báo khác.'] },
    { h: '2. Hình thức giao nhận', ul: ['Giao nhận trực tiếp giữa hai bên tại địa điểm công cộng, an toàn.', 'Giao qua đơn vị vận chuyển do người bán lựa chọn hoặc hai bên thỏa thuận.'] },
    { h: '3. Phí giao hàng', p: ['Phí vận chuyển do người bán và người mua thỏa thuận, được thể hiện rõ trước khi đặt hàng/thanh toán. Tất Tần Tật không thu thêm phí vận chuyển.'] },
    { h: '4. Thời hạn giao hàng', ul: ['Người bán phải giao hàng đúng thời hạn đã cam kết trong tin đăng hoặc thỏa thuận.', 'Với đơn thanh toán online, nếu người bán không giao hàng trong 5 ngày kể từ khi đơn được thanh toán, đơn bị hủy và tiền hoàn lại cho người mua.'] },
    { h: '5. Kiểm tra hàng khi nhận', ul: ['Người mua kiểm tra ngoại quan, số lượng, đúng mô tả trước khi xác nhận nhận hàng; nên quay video khi mở kiện hàng giá trị cao.', 'Nếu hàng sai mô tả, thiếu, hư hỏng, báo ngay cho người bán và gửi khiếu nại trên hệ thống trong thời hạn quy định.'] },
    { h: '6. Rủi ro và trách nhiệm', ul: ['Rủi ro mất mát, hư hỏng trong vận chuyển thuộc về người bán cho đến khi người mua nhận hàng, trừ khi có thỏa thuận khác.', 'Giao hàng chậm, thất lạc do đơn vị vận chuyển: người bán chịu trách nhiệm làm việc với đơn vị vận chuyển và hỗ trợ người mua.'] },
    { h: '7. Hàng cấm vận chuyển', p: ['Không giao nhận hàng hóa thuộc danh mục cấm hoặc hạn chế vận chuyển theo quy định pháp luật.'] },
  ],
};

const returns: Policy = {
  slug: 'doi-tra-hoan-tien', href: '/chinh-sach/doi-tra-hoan-tien',
  title: 'Chính sách đổi trả hàng và hoàn tiền',
  subtitle: 'Điều kiện, thời hạn và cách thức đổi trả, hoàn tiền cho người mua',
  description: 'Điều kiện đổi trả, thời hạn, quy trình và hình thức hoàn tiền khi mua hàng trên Tất Tần Tật.',
  sections: [
    { h: '1. Các trường hợp được đổi trả/hoàn tiền', ul: ['Hàng không đúng mô tả, hình ảnh, thông số mà người bán đã đăng.', 'Hàng thiếu, sai chủng loại, hư hỏng do vận chuyển hoặc có lỗi kỹ thuật không được công bố.', 'Hàng giả, hàng nhái, hàng cấm.', 'Người bán không giao hàng hoặc giao quá hạn cam kết.', 'Các trường hợp khác theo thỏa thuận giữa hai bên hoặc quyết định giải quyết khiếu nại.'] },
    { h: '2. Trường hợp không áp dụng', ul: ['Người mua đổi ý khi hàng đúng mô tả (trừ khi người bán chấp nhận).', 'Hàng đã qua sử dụng đúng như mô tả tin đăng (hàng cũ/thanh lý) và đã được người mua kiểm tra, đồng ý.', 'Hư hỏng do người mua sử dụng, bảo quản sai cách.', 'Gửi yêu cầu quá thời hạn quy định.'] },
    { h: '3. Thời hạn yêu cầu', p: ['Người mua gửi yêu cầu đổi trả/khiếu nại trên hệ thống khi đơn đang giao, đã giao hoặc trong 7 ngày sau khi hoàn tất đơn. Với hàng điện tử, hàng giá trị cao, người mua nên kiểm tra và phản hồi ngay khi nhận hàng.'] }, // CONFIRM
    { h: '4. Quy trình', ul: ['Bước 1: Vào Đơn hàng → chọn đơn → "Khiếu nại", chọn lý do, mô tả và gửi bằng chứng.', 'Bước 2: Hai bên trao đổi, Tất Tần Tật hỗ trợ xác minh và hòa giải theo Chính sách giải quyết khiếu nại.', 'Bước 3: Nếu được chấp thuận, người mua gửi trả hàng (nếu cần) trong thời hạn thống nhất; người bán kiểm tra và xác nhận.', 'Bước 4: Hoàn tiền hoặc đổi hàng theo kết quả.'] },
    { h: '5. Chi phí đổi trả', p: ['Lỗi thuộc về người bán (sai mô tả, hàng lỗi, giao sai): người bán chịu phí vận chuyển đổi trả. Người mua đổi ý được người bán đồng ý: người mua chịu phí.'] },
    { h: '6. Hình thức và thời gian hoàn tiền', ul: ['Hoàn toàn bộ hoặc một phần tùy kết quả giải quyết.', 'Đơn thanh toán đảm bảo: tiền đang được giữ sẽ hoàn lại cho người mua sau khi có kết quả, về phương thức thanh toán ban đầu hoặc tài khoản do người mua cung cấp.', 'Thời gian hoàn tiền dự kiến 3-7 ngày làm việc kể từ khi có kết quả; có thể lâu hơn tùy cổng thanh toán và ngân hàng.', // CONFIRM
      'Đơn COD hoặc giao dịch trực tiếp: hai bên tự hoàn tiền theo kết quả; Tất Tần Tật hỗ trợ đôn đốc và xử lý tài khoản vi phạm nếu người bán không thực hiện.'] },
  ],
};

const termination: Policy = {
  slug: 'cung-cap-cham-dut-dich-vu', href: '/chinh-sach/cung-cap-cham-dut-dich-vu',
  title: 'Phương thức cung cấp dịch vụ, chấm dứt dịch vụ và hoàn tiền',
  subtitle: 'Cách thức cung cấp dịch vụ của sàn và điều kiện chấm dứt',
  description: 'Phương thức cung cấp dịch vụ, điều kiện tạm ngừng, chấm dứt và hoàn phí dịch vụ trên Tất Tần Tật.',
  sections: [
    { h: '1. Phương thức cung cấp dịch vụ', ul: ['Dịch vụ cung cấp hoàn toàn trực tuyến qua website www.tattantat.vn và ứng dụng di động Tất Tần Tật (iOS, Android).', 'Dịch vụ cơ bản: đăng tin, tìm kiếm, nhắn tin, đặt hàng, thanh toán đảm bảo, đánh giá, khiếu nại.', 'Dịch vụ trả phí: gói người bán, đẩy tin, tin nổi bật. Dịch vụ có hiệu lực ngay khi thanh toán thành công hoặc theo thời điểm hiển thị trên hệ thống.'] },
    { h: '2. Chấm dứt do thành viên', ul: ['Thành viên có thể xóa tài khoản bất kỳ lúc nào tại trang Xóa tài khoản (/xoa-tai-khoan) sau khi hoàn tất các đơn hàng, khiếu nại đang xử lý.', 'Khi xóa tài khoản, tin đăng bị gỡ và dữ liệu cá nhân được xử lý theo Chính sách bảo mật.', 'Số dư trong ví còn lại được hoàn theo mục 4.'] },
    { h: '3. Chấm dứt do chủ quản sàn', ul: ['Vi phạm Quy chế hoạt động, đăng hàng cấm, lừa đảo, gian lận, tái phạm sau cảnh báo.', 'Theo yêu cầu của cơ quan nhà nước có thẩm quyền.', 'Tài khoản không hoạt động trong thời gian dài sau khi đã thông báo.', 'Tất Tần Tật thông báo lý do cho thành viên (trừ trường hợp pháp luật không cho phép) và thành viên có quyền khiếu nại quyết định.'] },
    { h: '4. Hoàn tiền khi chấm dứt', ul: ['Dịch vụ trả phí chưa sử dụng hoặc chưa hiển thị: hoàn 100% phí khi thành viên yêu cầu hủy trước khi dịch vụ có hiệu lực.', // CONFIRM
      'Dịch vụ đã có hiệu lực: không hoàn phí cho thời gian đã sử dụng; có thể hoàn theo tỷ lệ thời gian còn lại nếu dịch vụ bị gián đoạn do lỗi hệ thống của Tất Tần Tật.', // CONFIRM
      'Chấm dứt do thành viên vi phạm: không hoàn phí dịch vụ đã mua.',
      'Số dư ví chưa sử dụng được hoàn cho chủ tài khoản sau khi xác minh danh tính, trong 7-15 ngày làm việc; khoản bị tạm giữ vì khiếu nại, tranh chấp được xử lý sau khi có kết quả.', // CONFIRM
      `Yêu cầu hoàn tiền gửi tới ${C.email} hoặc qua mục Hỗ trợ trong tài khoản.`] },
    { h: '5. Quyền và nghĩa vụ sau khi chấm dứt', p: ['Hai bên hoàn tất nghĩa vụ phát sinh trước thời điểm chấm dứt (đơn hàng, thanh toán, bảo hành, khiếu nại). Dữ liệu được lưu theo thời hạn pháp luật yêu cầu.'] },
  ],
};

export const POLICIES: Policy[] = [regulations, privacy, disputes, conditions, payment, ranking, shipping, returns, termination];
export const EXTRA_POLICIES = POLICIES.slice(3);

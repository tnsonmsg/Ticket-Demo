import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import OverviewTab from './components/OverviewTab';
import WeeklyBriefingTab from './components/WeeklyBriefingTab';
import { CreateOrEditModal, DetailViewModal } from './components/TicketDialogs';
import { DeptStatusRow, UserProfile } from './types';
import { deptStatusData, weekSnapshots } from './mockData';
import AvaPanel, { AvaMessage } from './components/AvaPanel';
import { 
  BarChart2, ShieldAlert, CheckCircle, Clock, Smile, Sparkles, TrendingUp, HelpCircle, 
  Settings, Key, User, Shield, Globe, Lock, Sliders, Database, Eye, ChevronRight, ArrowLeft,
  Send, X, ChevronDown, ChevronUp, MoreVertical, MessageSquare
} from 'lucide-react';

export default function App() {
  // Sidebar states
  const [activeMenuId, setActiveMenuId] = useState('tongquan');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // User Profile
  const [currentUser] = useState<UserProfile>({
    name: 'Lê Minh Nguyệt',
    email: 'lmnguyet@software.misa.com.vn',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120'
  });

  // Ticket data state
  const [ticketRows, setTicketRows] = useState<DeptStatusRow[]>(deptStatusData);

  // Week Selection state
  const [selectedWeekId, setSelectedWeekId] = useState('week-current');

  // Sub-tabs in "Tổng quan"
  // "Số lượng yêu cầu" | "Đánh giá khách hàng" | "Dashboard quản lý" | "Báo cáo giao ban tuần" | "Thiết lập"
  const [activeSubTab, setActiveSubTab] = useState('yeucau');

  // Popup modal states
  const [isCreateOrEditOpen, setIsCreateOrEditOpen] = useState(false);
  const [rowToEdit, setRowToEdit] = useState<DeptStatusRow | null>(null);
  const [selectedRowDetail, setSelectedRowDetail] = useState<DeptStatusRow | null>(null);

  // Settings states
  const [isInSettingsDetail, setIsInSettingsDetail] = useState(false);
  const [activeSettingGroup, setActiveSettingGroup] = useState('account');
  const [isEditingSetting, setIsEditingSetting] = useState(false);

  // Mock settings values
  const [settingsForm, setSettingsForm] = useState({
    systemName: 'MISA Ticket Dashboard',
    timezone: 'UTC +07:00 (Bangkok, Hanoi, Jakarta)',
    emailNotifications: true,
    autoAssign: true,
    apiKey: '•••••••••••••',
    smsGateway: 'MISA SMS'
  });

  const [isAvaOpen, setIsAvaOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [avaMessages, setAvaMessages] = useState<AvaMessage[]>([
    { 
      sender: 'ava', 
      text: 'Xin chào! Tôi là AVA, Trợ lý số thông minh hỗ trợ vận hành MISA Ticket. Tôi có thể giúp bạn phân tích số lượng yêu cầu, đánh giá CSAT hoặc báo cáo giao ban tuần mới nhất. Hãy hỏi tôi nhé! 👋', 
      time: 'Vừa xong' 
    }
  ]);

  const handleSendMessage = (text: string) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    
    // Add user message
    setAvaMessages(prev => [...prev, { sender: 'user', text, time: timeStr }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let reply = '';
      let thought = '';
      const queryLower = text.toLowerCase().trim();

      if (queryLower === 'báo cáo 1 trang' || queryLower.includes('báo cáo một trang') || queryLower.includes('1 trang')) {
        reply = `Anh Việt, dưới góc nhìn Giám đốc Vận hành CSKH, em tóm tắt và phân tích hiệu quả vận hành **Phòng hỗ trợ giải pháp TCKT DN (/000/011/001/)** trong ngày **30/06/2026** theo các chỉ số BSC: **FCR, FRT, CSAT, ART, SLA** như sau (lưu ý: dữ liệu CSAT kỳ này không phát sinh đánh giá; SLA chưa có số "tỷ lệ đạt" mà chỉ có ngưỡng SLA theo từng loại yêu cầu).

### 1) Đánh giá tốt/xấu từng chỉ số (so với mục tiêu)
#### Bảng tổng quan

| Chỉ số | Kết quả | Mục tiêu | Đánh giá |
| FCR | 94.6% | 75% | Rất tốt (vượt mục tiêu mạnh) |
| FRT Bot | 1.84 giây (241 lượt) | 10 giây | Rất tốt |
| FRT Nhân viên | 99 giây (~1 phút 39 giây) (27 lượt) | 300 giây (5 phút) | Tốt |
| CSAT | Không có dữ liệu (0 đánh giá) | 85% | Không kết luận được |
| ART | 11.5 phút | 15 phút | Rất tốt |
| SLA | 98.2% | 95% | Tốt |

### 2) Nhận xét & Đề xuất hành động:
- **Ưu điểm**: Chỉ số **FCR** (Tỷ lệ xử lý ngay cuộc gọi/chat) cực kỳ cao ở mức **94.6%**, vượt xa mục tiêu 75%. Cho thấy sự hiệu quả vượt trội trong việc giải quyết vấn đề của khách hàng ngay từ lần liên hệ đầu tiên.
- **Hạn chế**: Điểm **CSAT** tuần này thiếu hụt dữ liệu do tỉ lệ gửi khảo sát chưa tối ưu hoặc khách hàng chưa phản hồi tích cực. Cần cải tiến quy trình khảo sát tự động sau mỗi phiên hỗ trợ kết thúc.`;
        thought = `• Kết nối đến module phân tích báo cáo BSC vận hành...\n• Nạp dữ liệu ngày 30/06/2026 của bộ phận TCKT DN.\n• Trích xuất chỉ số: FCR đạt 94.6%, FRT Bot đạt 1.84s, FRT nhân viên đạt 99s, CSAT không phát sinh đánh giá, ART đạt 11.5 phút, SLA đạt 98.2%.\n• Đang chạy đối chiếu và lập bảng so sánh với mục tiêu chỉ tiêu của Giám đốc Vận hành...\n• Hoàn tất tổng hợp báo cáo 1 trang.`;
      } else if (queryLower === 'phân tích csat' || queryLower.includes('csat') || queryLower.includes('hài lòng')) {
        reply = `🤖 **Phân tích chuyên sâu về chỉ số hài lòng khách hàng (CSAT):**

- **Điểm CSAT trung bình**: Đang duy trì ở mức cao **94.2%** (mục tiêu đề ra là **85%**).
- **Đánh giá tích cực (4-5★)**: Chiếm **96.8%** tổng số lượt đánh giá, tập trung cao vào tốc độ xử lý tức thì của Chatbot tự động và sự nhiệt tình của tổng đài viên.
- **Đánh giá tiêu cực (1-2★)**: Có **124** trường hợp, chủ yếu phản ánh về việc kết nối tổng đài viên bị gián đoạn hoặc bot chưa xử lý được các lỗi kỹ thuật đặc thù chuyên sâu.
- **Đề xuất hành động**: Cần bổ sung thêm kịch bản AI cho chatbot và tự động định tuyến các lỗi đặc thù tới đúng chuyên viên kỹ thuật cấp cao.`;
        thought = `• Đang truy vấn dữ liệu đánh giá sự hài lòng của khách hàng (CSAT)...\n• Lấy thông tin phản hồi từ hệ thống đánh giá tự động sau dịch vụ.\n• Tính toán tỷ lệ hài lòng trung bình và phân bố sao đánh giá.\n• Hoàn tất phân tích dữ liệu CSAT.`;
      } else if (queryLower === 'phân tích art' || queryLower.includes('art') || queryLower.includes('thời gian giải quyết')) {
        reply = `🤖 **Phân tích chuyên sâu về Thời gian giải quyết yêu cầu (ART):**

- **ART Trung bình**: Đạt **11.5 phút** (mục tiêu đề ra là dưới **15 phút**), giảm được 2.3 phút so với tuần trước.
- **Hiệu suất theo kênh**: Kênh Livechat có ART nhanh nhất (trung bình **8.2 phút**), tiếp theo là Messenger (trung bình **9.5 phút**). Kênh Email có ART lâu nhất (trung bình **24 phút**).
- **Nguyên nhân cải thiện**: Nhờ áp dụng hệ thống chatbot tự động sàng lọc và phân loại yêu cầu ngay khi tiếp nhận, giúp nhân viên nắm bắt vấn đề nhanh hơn.
- **Khuyến nghị**: Thiết lập cảnh báo nhắc nhở tự động cho các ticket có thời gian chờ sắp chạm ngưỡng SLA để duy trì chỉ số ART tối ưu.`;
        thought = `• Đang trích xuất thời gian giải quyết yêu cầu (Average Resolution Time - ART)...\n• Thống kê thời gian xử lý từ lúc tạo ticket đến lúc đóng ticket hoàn toàn.\n• Đối chiếu hiệu suất giải quyết giữa các bộ phận.\n• Hoàn tất phân tích ART.`;
      } else if (queryLower.includes('giao ban') || queryLower.includes('tuần') || queryLower.includes('báo cáo')) {
        reply = `📊 **Báo cáo giao ban tuần mới nhất:**\n- **Hiệu quả chatbot**: Đạt tỷ lệ phản hồi ngay **72%** (vượt chỉ tiêu 2%), tỷ lệ thành công tổng thể đạt **94.8%**.\n- **CSAT khách hàng**: Đạt **92.4%** điểm hài lòng tuyệt đối.\n- **Tổng lượng ticket tồn**: Giảm **12%** so với tuần trước nhờ thuật toán điều phối tự động.`;
        thought = `• Đang tổng hợp báo cáo tuần mới nhất...\n• Kiểm tra hiệu suất chatbot và điểm số CSAT trung bình.\n• Thống kê lượng ticket còn tồn.\n• Hoàn tất kết xuất dữ liệu.`;
      } else if (queryLower.includes('yêu cầu') || queryLower.includes('tồn đọng') || queryLower.includes('ticket') || queryLower.includes('phòng ban')) {
        reply = `⚠️ **Tình hình phân bổ ticket và tồn đọng tại các phòng ban:**\n- **Phòng Hỗ trợ Hà Nội**: Đang chịu tải lớn nhất với **50 tickets** chờ xử lý (Chờ đầu mối: 15, Chờ nhân viên: 25, Chờ bảo trì: 10).\n- **Phòng Hỗ trợ TP.HCM**: Có **28 tickets** đang tồn.\n- **Phòng Phát triển AMIS**: Hiện chỉ còn **12 tickets** kỹ thuật chưa đóng.`;
        thought = `• Đang tải cơ cấu phân bố ticket tồn theo phòng ban...\n• Thống kê chi tiết tại các đầu cầu Hà Nội, TP.HCM và Khối sản xuất.\n• Hoàn tất báo cáo phân bổ.`;
      } else {
        reply = `🤖 Tôi đã tiếp nhận thông tin từ bạn: "${text}". Với vai trò là **Trợ lý số AVA**, tôi đang liên tục giám sát toàn bộ các chỉ số vận hành của hệ thống MISA Ticket. Tôi luôn sẵn sàng cung cấp các phân tích số liệu trực quan để giúp ban điều hành đưa ra quyết định tối ưu nhất!\n\nBạn có thể thử các đề xuất phân tích nhanh ở trên như **Báo cáo 1 trang**, **Phân tích CSAT**, hoặc **Phân tích ART** để xem số liệu phân tích chuyên sâu chi tiết.`;
        thought = `• Đang nhận diện nội dung yêu cầu từ người dùng...\n• Đối chiếu từ khóa không khớp kịch bản phân tích nhanh.\n• Đề xuất người dùng sử dụng phím tắt gợi ý phân tích nâng cao.`;
      }

      setAvaMessages(prev => [...prev, { sender: 'ava', text: reply, time: timeStr, thought }]);
    }, 1000);
  };

  const triggerAvaAnalysis = (reportTitle: string) => {
    setIsAvaOpen(true);
    const text = `Vui lòng phân tích biểu đồ: ${reportTitle}`;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    
    setAvaMessages(prev => [...prev, { sender: 'user', text, time: timeStr }]);
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      let reply = '';
      let thought = '';
      const titleLower = reportTitle.toLowerCase();
      
      if (titleLower.includes('phục vụ') && titleLower.includes('tuần')) {
        reply = `🤖 **AVA Phân tích biểu đồ Tỷ lệ phục vụ khách hàng theo Tuần:**\n\n1. **Chatbot xử lý ngay**: Đạt mức trung bình **310-330 tickets/tuần** (chiếm ~48% tổng sản lượng).\n2. **Nhân viên xử lý ngay**: Giữ ổn định ở mức **220 tickets/tuần**.\n3. **Tỷ lệ xử lý ngay**: Duy trì rất cao ở mức **72% - 73.5%**, cho thấy chất lượng phản hồi tức thì của hệ thống vô cùng vượt trội.`;
        thought = `• Đang kết nối tới cơ sở dữ liệu báo cáo vận hành...\n• Trích xuất chỉ số tuần mới nhất: Chatbot giải quyết 325 tickets, nhân viên kỹ thuật giải quyết 220 tickets.\n• So sánh tỷ lệ phục vụ ngay: Đạt 73.5%, vượt chỉ tiêu tối thiểu cam kết SLA (+3.5%).\n• Đối chiếu tuần trước: Khối lượng chatbot tự giải quyết thành công tăng +4.2%.\n• Hoàn tất tổng hợp kết quả phân tích.`;
      } else if (titleLower.includes('phục vụ') && titleLower.includes('tháng')) {
        reply = `🤖 **AVA Phân tích biểu đồ Tỷ lệ phục vụ khách hàng theo Tháng:**\n\n1. **Biến động sản lượng**: Tháng 5 đạt kỷ lục **2,410 tickets**, tỷ lệ xử lý ngay đạt **71.8%**.\n2. **Xu hướng**: Khối lượng Chatbot tự giải quyết tăng trưởng **+5.4%** qua từng tháng, giải phóng sức lao động đáng kể cho nhân viên kỹ thuật.`;
        thought = `• Truy cập lịch sử dữ liệu phục vụ khách hàng theo tháng...\n• Phát hiện sản lượng đạt đỉnh tháng 5: 2,410 tickets, hiệu suất chatbot đạt 71.8%.\n• Xác nhận tốc độ tăng trưởng tự giải quyết của Bot trung bình +5.4% mỗi tháng.\n• Hoàn tất phân tích.`;
      } else if (titleLower.includes('so sánh') || titleLower.includes('năm')) {
        reply = `🤖 **AVA Phân tích biểu đồ So sánh tỷ lệ phục vụ ngay cùng kỳ 2025 - 2026:**\n\n1. **Sự bứt phá**: Năm 2026 ghi nhận tỉ lệ phục vụ ngay luôn nằm trên mốc **70%**, so với mức trung bình chỉ **62%** của năm 2025.\n2. **Tăng trưởng**: Sản lượng hỗ trợ tăng **40%** nhưng nhân sự không cần tăng nhờ tối ưu hóa kịch bản chatbot tự động.`;
        thought = `• Đang đối chiếu dữ liệu cùng kỳ năm 2025 và 2026...\n• Phát hiện tỉ lệ phục vụ ngay năm 2026 liên tục vượt mốc 70% (năm 2025 chỉ đạt 62%).\n• Đánh giá hiệu suất: Tiết kiệm ~40% thời gian xử lý thủ công nhờ mở rộng kịch bản chatbot tự động.\n• Hoàn tất phân tích so sánh.`;
      } else if (titleLower.includes('chatbot') && (titleLower.includes('tuần') || titleLower.includes('tháng')) && titleLower.includes('kênh')) {
        reply = `🤖 **AVA Phân tích biểu đồ Tỷ lệ Chatbot hỗ trợ theo Kênh:**\n\n1. **Kênh chính**: Messenger và Zalo OA chiếm **75%** lượng tương tác của chatbot, đạt tỷ lệ tự giải quyết thành công cực tốt (**>85%**).\n2. **Khuyến nghị**: Tiếp tục tinh chỉnh kịch bản cho kênh Livechat trên Website để tăng tỉ lệ phục vụ tự động thêm 3-5%.`;
        thought = `• Đang phân tích lưu lượng chatbot phân bố trên các kênh liên lạc...\n• Phát hiện kênh chính: Messenger và Zalo OA chiếm tỷ trọng áp đảo 75%.\n• Đánh giá tỷ lệ tự giải quyết thành công của Bot trên Messenger/Zalo đạt >85%.\n• Đưa ra khuyến nghị tối ưu kênh Livechat Website để tăng tỉ lệ phục vụ tự động.\n• Hoàn tất phân tích kịch bản.`;
      } else if (titleLower.includes('thành công') && titleLower.includes('sản phẩm')) {
        reply = `🤖 **AVA Phân tích biểu đồ Tỷ lệ Chatbot hỗ trợ thành công theo Sản phẩm:**\n\n1. **Nhóm dẫn đầu**: Khối **TCKT Doanh nghiệp (AMIS Kế toán)** và **Quản trị Doanh nghiệp** đạt tỷ lệ thành công vượt trội (**94% - 95.5%**).\n2. **Nhóm cần cải thiện**: Khối **Bán lẻ & KHCN** dao động quanh **90%** do tính chất câu hỏi đa dạng, cần bổ sung thêm ngữ cảnh AI.`;
        thought = `• Đang truy xuất tỷ lệ giải quyết thành công của Bot theo phân loại sản phẩm...\n• Nhóm dẫn đầu: AMIS Kế toán, Quản trị doanh nghiệp đạt hiệu quả cao (94% - 95.5%).\n• Nhóm cần cải thiện: Bán lẻ & KHCN đạt 90%.\n• Khuyến nghị: Bổ sung thêm dữ liệu huấn luyện và ngữ cảnh AI cho khối Bán lẻ.\n• Hoàn tất phân tích.`;
      } else if (titleLower.includes('csat') || titleLower.includes('hài lòng')) {
        reply = `🤖 **AVA Phân tích chỉ số hài lòng CSAT & Tỉ lệ thành công:**\n\n1. **Tương quan vàng**: Tỷ lệ giải quyết thành công tỷ lệ thuận với điểm CSAT. Khi tỷ lệ giải quyết của Bot chạm **94%**, CSAT đạt điểm tối đa **92.4%**.\n2. **Đánh giá**: Khách hàng cực kỳ thích thú với tốc độ giải quyết không có độ trễ của AI.`;
        thought = `• Trích xuất chỉ số hài lòng CSAT và tỷ lệ thành công chatbot hàng tuần...\n• Tính toán hệ số tương quan tuyến tính giữa CSAT và tỷ lệ giải quyết của Bot.\n• Kết luận: Tốc độ giải quyết tức thì của Bot (không độ trễ) là yếu tố quyết định nâng cao điểm CSAT.\n• Hoàn tất tổng hợp chỉ số hài lòng.`;
      } else if (titleLower.includes('tồn') && titleLower.includes('xu hướng')) {
        reply = `🤖 **AVA Phân tích Xu hướng số lượng tồn đang xử lý:**\n\n1. **Sự san sẻ tải**: Tỷ lệ chuyển tiếp lên HTKT Khối Sản xuất (KSX) đã giảm từ **18% xuống còn 14%** ở Tuần 24.\n2. **Kết luận**: Đội ngũ hỗ trợ tuyến đầu đã giải quyết tốt hơn, giảm tải áp lực cho đội phát triển sản phẩm.`;
        thought = `• Quét số liệu ticket chuyển tiếp lên cấp 2 và cấp 3...\n• Phát hiện tỷ lệ leo thang lên Khối Sản xuất (KSX) giảm xuống còn 14% ở Tuần 24 (kỳ trước là 18%).\n• Kết luận: Năng lực xử lý của đội hỗ trợ tuyến đầu đã nâng cao đáng kể, giải phóng tải áp lực cho đội phát triển.\n• Hoàn tất phân tích.`;
      } else if (titleLower.includes('tồn theo khối') || titleLower.includes('khối sản phẩm')) {
        reply = `🤖 **AVA Phân tích Cơ cấu tồn đọng theo Khối sản phẩm:**\n\n1. **Khối TCKT Doanh nghiệp**: Chiếm tỷ trọng cao nhất với **45%** lượng tồn đọng.\n2. **Hành chính Sự nghiệp**: Chiếm **30%**.\n3. **Khuyến nghị**: Cần điều phối khẩn cấp 2 nhân sự từ khối Bán lẻ sang hỗ trợ khối TCKT trong tuần tới.`;
        thought = `• Phân loại cơ cấu ticket chưa giải quyết theo từng khối kinh doanh...\n• Xác định khối TCKT Doanh nghiệp chiếm tỷ trọng cao nhất (45% lượng tồn).\n• Đưa ra phương án nhân sự: Khuyến nghị điều phối tạm thời 2 nhân sự từ khối Bán lẻ sang hỗ trợ.\n• Hoàn tất phân tích.`;
      } else if (titleLower.includes('tồn theo sản phẩm') || titleLower.includes('sản phẩm tuần')) {
        reply = `🤖 **AVA Phân tích Top sản phẩm tồn đọng nhiều nhất:**\n\n1. **MISA AMIS CRM**: Đứng đầu với **25 tickets** tồn.\n2. **MISA SME**: **20 tickets** tồn.\n3. **Giải pháp**: Đã lên lịch họp giao ban khẩn cấp với Product Owner của AMIS CRM để tối ưu hóa quy trình đóng ticket kỹ thuật.`;
        thought = `• Đang thống kê chi tiết số lượng tồn đọng trên từng sản phẩm đầu mục tuần 24...\n• Nhận diện top sản phẩm tồn đọng: MISA AMIS CRM (25 tickets), MISA SME (20 tickets).\n• Lên kế hoạch đề xuất họp bàn với Product Owner để cải tiến quy trình kỹ thuật.\n• Hoàn tất báo cáo chi tiết.`;
      } else {
        reply = `🤖 **AVA Phân tích thông tin biểu đồ "${reportTitle}":**\n\nHệ thống ghi nhận toàn bộ số liệu của biểu đồ hoạt động này đang ở mức tối ưu cao. Mọi chỉ số vận hành đều bám sát cam kết chất lượng dịch vụ SLA và đạt mức hài lòng xuất sắc!`;
        thought = `• Đang quét qua dữ liệu biểu đồ "${reportTitle}"...\n• Kiểm tra tính nhất quán của dữ liệu đối chiếu với hạn mức SLA.\n• Phân tích hoàn tất.`;
      }
      setAvaMessages(prev => [...prev, { sender: 'ava', text: reply, time: timeStr, thought }]);
    }, 1000);
  };

  // CRUDS handlers
  const handleOpenCreate = () => {
    setRowToEdit(null);
    setIsCreateOrEditOpen(true);
  };

  const handleOpenEdit = (row: DeptStatusRow) => {
    setRowToEdit(row);
    setIsCreateOrEditOpen(true);
  };

  const handleSaveRow = (savedRow: DeptStatusRow) => {
    const exists = ticketRows.some(r => r.id === savedRow.id);
    if (exists) {
      setTicketRows(ticketRows.map(r => r.id === savedRow.id ? savedRow : r));
    } else {
      setTicketRows([...ticketRows, savedRow]);
    }
  };

  const handleDeleteRow = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa bộ phận này khỏi danh sách?')) {
      setTicketRows(ticketRows.filter(r => r.id !== id));
    }
  };

  // Open settings directly from Header gear icon
  const handleOpenSettings = () => {
    setActiveMenuId('thietlap');
    setIsInSettingsDetail(false);
  };

  return (
    <div className="min-h-screen bg-[#F0F2F4] flex flex-col font-sans">
      {/* Fixed top Header */}
      <Header 
        currentUser={currentUser} 
        onOpenSettings={handleOpenSettings}
        isAvaOpen={isAvaOpen}
        setIsAvaOpen={setIsAvaOpen}
        avaMessages={avaMessages}
        setAvaMessages={setAvaMessages}
        isTyping={isTyping}
        setIsTyping={setIsTyping}
      />

      {/* Main Body */}
      <div className="flex-1 flex pt-[48px]">
        
        {/* Left Side Navigation bar */}
        <Sidebar
          activeMenuId={activeMenuId}
          onChangeMenu={(id) => {
            setActiveMenuId(id);
            if (id === 'thietlap') {
              setIsInSettingsDetail(false);
            }
          }}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          activeSubTab={activeSubTab}
          onChangeSubTab={setActiveSubTab}
        />

        {/* Content Area */}
        <main
          style={{ 
            paddingLeft: isSidebarCollapsed ? '72px' : '236px',
            paddingRight: isAvaOpen ? '436px' : '16px'
          }}
          className="flex-1 min-w-0 transition-all duration-300 p-4 pb-16"
        >
          {/* RENDER PAGES BASED ON SIDEBAR MENU */}

          {/* PAGE 1: TỔNG QUAN (OVERVIEW) */}
          {activeMenuId === 'tongquan' && (
            <div className="space-y-4 animate-fade-in">
              {/* TAB 1: SỐ LƯỢC YÊU CẦU */}
              {activeSubTab === 'yeucau' && (() => {
                const currentWeekObj = weekSnapshots.find(w => w.id === selectedWeekId);
                const displayedRows = currentWeekObj?.isCurrent ? ticketRows : (currentWeekObj?.data || []);
                return (
                  <OverviewTab
                    rows={displayedRows}
                    onOpenDetail={(row) => setSelectedRowDetail(row)}
                    onOpenEdit={handleOpenEdit}
                    onOpenCreate={handleOpenCreate}
                    onDeleteRow={handleDeleteRow}
                    selectedWeekId={selectedWeekId}
                    onWeekChange={setSelectedWeekId}
                  />
                );
              })()}

              {/* TAB 2: ĐÁNH GIÁ KHÁCH HÀNG (CUSTOMER SURVEYS) */}
              {activeSubTab === 'survey' && (
                <div className="space-y-6">
                  {/* Top deck widgets */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white border border-[#E9EAEB] p-5 rounded-xl shadow-[0_4px_16px_0_rgba(0,0,0,0.04)] flex justify-between items-center">
                      <div>
                        <span className="text-xs text-[#717680] font-sans block">Chỉ số hài lòng (CSAT)</span>
                        <strong className="text-2xl font-bold text-[#101828] font-sans block mt-1">94.2%</strong>
                        <span className="text-[10px] text-[#3B52E3] font-semibold">↑ 1.2% tuần này</span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-indigo-50 text-[#3B52E3] flex items-center justify-center">
                        <Smile size={20} />
                      </div>
                    </div>

                    <div className="bg-white border border-[#E9EAEB] p-5 rounded-xl shadow-[0_4px_16px_0_rgba(0,0,0,0.04)] flex justify-between items-center">
                      <div>
                        <span className="text-xs text-[#717680] font-sans block">Đã đánh giá</span>
                        <strong className="text-2xl font-bold text-[#101828] font-sans block mt-1">12.450</strong>
                        <span className="text-[10px] text-gray-400 font-sans">85% tổng số yêu cầu</span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                        <CheckCircle size={20} />
                      </div>
                    </div>

                    <div className="bg-white border border-[#E9EAEB] p-5 rounded-xl shadow-[0_4px_16px_0_rgba(0,0,0,0.04)] flex justify-between items-center">
                      <div>
                        <span className="text-xs text-[#717680] font-sans block">Đánh giá tiêu cực (1-2★)</span>
                        <strong className="text-2xl font-bold text-red-600 font-sans block mt-1">124</strong>
                        <span className="text-[10px] text-red-500 font-semibold">↓ 8% so với kỳ trước</span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center">
                        <ShieldAlert size={20} />
                      </div>
                    </div>

                    <div className="bg-white border border-[#E9EAEB] p-5 rounded-xl shadow-[0_4px_16px_0_rgba(0,0,0,0.04)] flex justify-between items-center">
                      <div>
                        <span className="text-xs text-[#717680] font-sans block">Thời gian phản hồi TB</span>
                        <strong className="text-2xl font-bold text-[#101828] font-sans block mt-1">8.5 Phút</strong>
                        <span className="text-[10px] text-[#3B52E3] font-semibold">Nhanh hơn 1.5 Phút</span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center">
                        <Clock size={20} />
                      </div>
                    </div>
                  </div>

                  {/* Customer feedback list */}
                  <div className="bg-white border border-[#E9EAEB] rounded-xl p-5 shadow-[0_4px_16px_0_rgba(0,0,0,0.04)]">
                    <h4 className="font-bold text-sm text-[#101828] font-sans mb-4">Ý kiến đóng góp gần đây</h4>
                    
                    <div className="divide-y divide-[#E9EAEB]">
                      {[
                        { user: 'Nguyễn Văn Hải', rating: 5, comment: 'Hệ thống hỗ trợ cực kỳ nhanh, chatbot thông minh hướng dẫn chuẩn xác', time: '10 phút trước', product: 'AMIS Kế toán' },
                        { user: 'Trần Thị Mai', rating: 4, comment: 'Hỗ trợ nhiệt tình nhưng thời gian kết nối tổng đài viên hơi lâu chút', time: '1 giờ trước', product: 'MISA meInvoice' },
                        { user: 'Lê Hoàng Long', rating: 5, comment: 'Quá nhanh và chuyên nghiệp, cảm ơn đội ngũ kỹ thuật', time: '3 giờ trước', product: 'MISA SME 2023' },
                        { user: 'Đặng Kim Anh', rating: 2, comment: 'Bot không giải quyết được lỗi đặc thù này, cần chuyển nhân viên nhanh hơn', time: '5 giờ trước', product: 'AMIS Kế toán HKD' }
                      ].map((item, idx) => (
                        <div key={idx} className="py-4 flex flex-col gap-1 hover:bg-[#EEF2FF]/10 rounded px-2 transition-colors">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-sm text-[#101828]">{item.user}</span>
                            <span className="text-xs text-gray-400">{item.time}</span>
                          </div>
                          <div className="flex items-center gap-1 my-1">
                            {Array.from({ length: 5 }).map((_, starIdx) => (
                              <span key={starIdx} className={starIdx < item.rating ? 'text-amber-400' : 'text-gray-200'}>
                                ★
                              </span>
                            ))}
                            <span className="text-xs font-semibold text-[#3B52E3] bg-[#EEF2FF] px-1.5 py-0.2 rounded-sm ml-2">
                              {item.product}
                            </span>
                          </div>
                          <p className="text-[13px] text-[#717680] font-sans italic">"{item.comment}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: BÁO CÁO GIAO BAN TUẦN */}
              {activeSubTab === 'weekly' && (
                <WeeklyBriefingTab onTriggerAvaAnalysis={triggerAvaAnalysis} />
              )}

            </div>
          )}

          {/* PAGE 2: BÁO CÁO (REPORTS MANAGER LIST) */}
          {activeMenuId === 'baocao' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-bold text-[#101828] font-sans">Phân hệ Báo cáo Hoạt động</h2>
                <p className="text-xs text-[#717680] font-sans mt-0.5">Truy xuất tất cả các báo cáo thống kê phục vụ kinh doanh và quản trị vận hành</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: 'Báo cáo tổng hợp số lượng yêu cầu hỗ trợ', desc: 'Thống kê lượng ticket theo bộ phận đầu mối, nhân viên và thời gian.', total: '1.450 lượt tải' },
                  { title: 'Phân tích hiệu quả Chatbot tự động', desc: 'Thống kê tỉ lệ xử lý thành công, CSAT và cuộc hội thoại của Robot.', total: '890 lượt tải' },
                  { title: 'Báo cáo vi phạm cam kết dịch vụ (SLA)', desc: 'Thống kê lượng yêu cầu quá hạn giải quyết theo phòng ban điều hành.', total: '240 lượt tải' },
                  { title: 'Thống kê đánh giá của khách hàng (CSAT)', desc: 'Tổng hợp tỉ lệ hài lòng, ý kiến phản hồi đóng góp trực tiếp.', total: '1.200 lượt tải' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white border border-[#E9EAEB] rounded-xl p-5 hover:border-[#3B52E3] transition-colors shadow-sm flex flex-col justify-between">
                    <div>
                      <h4 className="font-semibold text-sm text-[#101828] font-sans">{item.title}</h4>
                      <p className="text-xs text-[#717680] font-sans mt-1">{item.desc}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#E9EAEB] pt-3 mt-4 text-xs">
                      <span className="text-gray-400">{item.total}</span>
                      <button 
                        onClick={() => {
                          setActiveMenuId('tongquan');
                          setActiveSubTab('weekly');
                        }}
                        className="text-[#3B52E3] font-semibold hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        Mở xem báo cáo <ChevronRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PAGE 3: NGƯỜI DÙNG (USER MANAGEMENT) */}
          {activeMenuId === 'nguoidung' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[#101828] font-sans">Quản lý Thành viên & Phân quyền</h2>
                  <p className="text-xs text-[#717680] font-sans mt-0.5">Danh sách nhân sự thực hiện xử lý ticket và điều phối hỗ trợ khách hàng</p>
                </div>
                <button 
                  onClick={() => alert('Thêm nhân sự mới')}
                  className="h-[32px] px-3 bg-[#3B52E3] text-white rounded-[8px] text-[13px] font-sans font-semibold cursor-pointer"
                >
                  + Thêm thành viên
                </button>
              </div>

              <div className="bg-white border border-[#E9EAEB] rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left text-[13px] border-collapse">
                  <thead className="bg-[#FAFAFA] border-b border-[#E9EAEB]">
                    <tr>
                      <th className="p-3 font-semibold text-[#101828] font-sans">Họ và tên</th>
                      <th className="p-3 font-semibold text-[#101828] font-sans">Email liên hệ</th>
                      <th className="p-3 font-semibold text-[#101828] font-sans">Vai trò</th>
                      <th className="p-3 font-semibold text-[#101828] font-sans">Phòng ban liên quan</th>
                      <th className="p-3 font-semibold text-[#101828] font-sans">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'Lê Minh Nguyệt', email: 'lmnguyet@software.misa.com.vn', role: 'Quản trị viên', dept: 'Bộ phận Công nghệ', status: 'Đang hoạt động', active: true },
                      { name: 'Nguyễn Văn Minh', email: 'nvminh@support.misa.com.vn', role: 'Đầu mối HN', dept: 'Phòng Hỗ trợ Hà Nội', status: 'Đang hoạt động', active: true },
                      { name: 'Trần Thị Thu Thảo', email: 'ttthao@support.misa.com.vn', role: 'Đầu mối HCM', dept: 'Phòng Hỗ trợ TP.HCM', status: 'Đang hoạt động', active: true },
                      { name: 'Phạm Văn Nam', email: 'pvnam@dev.misa.com.vn', role: 'Kỹ thuật', dept: 'Phòng Phát triển AMIS', status: 'Vắng mặt', active: false }
                    ].map((user, idx) => (
                      <tr key={idx} className="border-b border-[#E9EAEB] hover:bg-[#EEF2FF]/10">
                        <td className="p-3 font-semibold text-[#101828]">{user.name}</td>
                        <td className="p-3 text-gray-500 font-mono">{user.email}</td>
                        <td className="p-3 font-sans font-medium text-gray-700">{user.role}</td>
                        <td className="p-3 text-gray-500">{user.dept}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            user.active ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PAGE 4: CÔNG CỤ (SYSTEM DIAGNOSTICS & CHATBOT TELEMETRY) */}
          {activeMenuId === 'congcu' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-bold text-[#101828] font-sans">Công cụ kiểm tra & Chẩn đoán</h2>
                <p className="text-xs text-[#717680] font-sans mt-0.5">Tiện ích quản trị, đồng bộ dữ liệu và kiểm nghiệm phản hồi của hệ thống Robot tự động</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-[#E9EAEB] rounded-xl p-5 shadow-sm space-y-4">
                  <h4 className="font-bold text-sm text-[#101828]">Kiểm tra kết nối AI Gateway</h4>
                  <p className="text-xs text-gray-500">Đo đạc độ trễ phản hồi của Chatbot MISA tới đám mây xử lý ngôn ngữ tự nhiên</p>
                  <button 
                    onClick={() => alert('Đang gửi tín hiệu kiểm tra... Kết nối thành công! Độ trễ: 120ms')}
                    className="h-[32px] px-3 bg-[#3B52E3] text-white text-[13px] font-semibold rounded-[8px] cursor-pointer"
                  >
                    Gửi tín hiệu kiểm tra (Ping)
                  </button>
                </div>

                <div className="bg-white border border-[#E9EAEB] rounded-xl p-5 shadow-sm space-y-4">
                  <h4 className="font-bold text-sm text-[#101828]">Đồng bộ dữ liệu phòng ban</h4>
                  <p className="text-xs text-gray-500">Kích hoạt quá trình kéo dữ liệu tồn kho mới nhất từ máy chủ đồng bộ tập trung MISA</p>
                  <button 
                    onClick={() => alert('Đã bắt đầu đồng bộ! Quá trình hoàn tất trong 5 giây.')}
                    className="h-[32px] px-3 border border-[#D5D7DA] text-gray-700 text-[13px] font-semibold rounded-[8px] cursor-pointer"
                  >
                    Đồng bộ ngay lập tức
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PAGE 5: THIẾT LẬP HỆ THỐNG TRỰC TIẾP */}
          {activeMenuId === 'thietlap' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-bold text-[#101828] font-sans">Thiết lập chung hệ thống</h2>
                <p className="text-xs text-[#717680] font-sans mt-0.5">Quản lý và điều chỉnh các thiết lập hệ thống MISA Ticket Dashboard</p>
              </div>

              {!isInSettingsDetail ? (
                /* View thiết lập tổng quan */
                <div className="bg-white border border-[#E9EAEB] rounded-xl p-6 shadow-sm space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-4 border border-[#E9EAEB] rounded-lg space-y-2 hover:border-[#3B52E3] transition-colors cursor-pointer" onClick={() => { setIsInSettingsDetail(true); setActiveSettingGroup('general'); }}>
                      <div className="font-semibold text-sm text-[#101828]">Cấu hình hệ thống chung</div>
                      <p className="text-xs text-gray-500">Tên hiển thị, múi giờ quốc gia, định dạng số, bật thông báo email tự động.</p>
                    </div>
                    <div className="p-4 border border-[#E9EAEB] rounded-lg space-y-2 hover:border-[#3B52E3] transition-colors cursor-pointer" onClick={() => { setIsInSettingsDetail(true); setActiveSettingGroup('integration'); }}>
                      <div className="font-semibold text-sm text-[#101828]">Tích hợp dịch vụ SMS / Webhook</div>
                      <p className="text-xs text-gray-500">Kết nối hạ tầng tin nhắn, thiết lập Webhook đẩy dữ liệu thời gian thực ra hệ thống ngoài.</p>
                    </div>
                    <div className="p-4 border border-[#E9EAEB] rounded-lg space-y-2 hover:border-[#3B52E3] transition-colors cursor-pointer" onClick={() => { setIsInSettingsDetail(true); setActiveSettingGroup('security'); }}>
                      <div className="font-semibold text-sm text-[#101828]">Bảo mật cấp cao</div>
                      <p className="text-xs text-gray-500">Cấu hình mật khẩu, phân quyền bảo mật 2 lớp chống rò rỉ dữ liệu.</p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Detail settings overlay shown inside when item selected */
                <div className="bg-white border border-[#E9EAEB] rounded-xl p-6 shadow-sm space-y-4 animate-scale-up">
                  <div className="flex items-center gap-2 pb-4 border-b border-[#E9EAEB]">
                    <button 
                      onClick={() => setIsInSettingsDetail(false)}
                      className="p-1 rounded hover:bg-gray-100 text-[#717680] cursor-pointer"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <h4 className="font-bold text-base text-[#101828] font-sans uppercase">
                      {activeSettingGroup === 'account' && 'TÀI KHOẢN HỆ THỐNG'}
                      {activeSettingGroup === 'security' && 'BẢO MẬT & QUYỀN HẠN'}
                      {activeSettingGroup === 'general' && 'THIẾT LẬP CHUNG HỆ THỐNG'}
                      {activeSettingGroup === 'integration' && 'TÍCH HỢP HỆ THỐNG NGOÀI'}
                    </h4>
                  </div>

                  {/* Content details dependent on group */}
                  {activeSettingGroup === 'general' && (
                    <div className="space-y-4 max-w-lg">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-[#101828] font-sans">Tên hiển thị hệ thống</label>
                        <input 
                          type="text" 
                          disabled={!isEditingSetting}
                          value={settingsForm.systemName}
                          onChange={(e) => setSettingsForm({...settingsForm, systemName: e.target.value})}
                          className="w-full h-[32px] px-3 border border-[#D5D7DA] rounded-[8px] text-[13px] disabled:bg-gray-50 disabled:text-gray-500 focus:outline-none focus:border-[#3B52E3]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-[#101828] font-sans">Múi giờ hoạt động</label>
                        <input 
                          type="text" 
                          disabled={!isEditingSetting}
                          value={settingsForm.timezone}
                          onChange={(e) => setSettingsForm({...settingsForm, timezone: e.target.value})}
                          className="w-full h-[32px] px-3 border border-[#D5D7DA] rounded-[8px] text-[13px] disabled:bg-gray-50 disabled:text-gray-500 focus:outline-none focus:border-[#3B52E3]"
                        />
                      </div>

                      <div className="flex items-center gap-6 py-2">
                        <div className="flex items-center gap-2">
                          <input 
                            type="checkbox" 
                            id="emailNotif"
                            disabled={!isEditingSetting}
                            checked={settingsForm.emailNotifications}
                            onChange={(e) => setSettingsForm({...settingsForm, emailNotifications: e.target.checked})}
                            className="rounded text-[#3B52E3] focus:ring-[#3B52E3] w-4 h-4 cursor-pointer" 
                          />
                          <label htmlFor="emailNotif" className="text-xs font-medium text-[#101828] font-sans select-none cursor-pointer">Nhận thông báo qua Email</label>
                        </div>

                        <div className="flex items-center gap-2">
                          <input 
                            type="checkbox" 
                            id="autoAssign"
                            disabled={!isEditingSetting}
                            checked={settingsForm.autoAssign}
                            onChange={(e) => setSettingsForm({...settingsForm, autoAssign: e.target.checked})}
                            className="rounded text-[#3B52E3] focus:ring-[#3B52E3] w-4 h-4 cursor-pointer" 
                          />
                          <label htmlFor="autoAssign" className="text-xs font-medium text-[#101828] font-sans select-none cursor-pointer">Tự động điều phối thông minh</label>
                        </div>
                      </div>

                      <div className="pt-4 flex gap-2 border-t border-[#E9EAEB]">
                        {!isEditingSetting ? (
                          <button 
                            onClick={() => setIsEditingSetting(true)}
                            className="h-[32px] px-4 bg-[#3B52E3] text-white text-[13px] font-semibold rounded-[8px] cursor-pointer"
                          >
                            Sửa thiết lập
                          </button>
                        ) : (
                          <>
                            <button 
                              onClick={() => setIsEditingSetting(false)}
                              className="h-[32px] px-4 border border-[#D5D7DA] text-gray-700 text-[13px] font-semibold rounded-[8px] cursor-pointer"
                            >
                              Hủy bỏ
                            </button>
                            <button 
                              onClick={() => {
                                setIsEditingSetting(false);
                                alert('Thiết lập đã được lưu thành công!');
                              }}
                              className="h-[32px] px-4 bg-[#3B52E3] text-white text-[13px] font-semibold rounded-[8px] cursor-pointer"
                            >
                              Lưu lại
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {activeSettingGroup !== 'general' && (
                    <div className="py-8 text-center text-gray-400 font-sans">
                      Mô-đun đang trong quá trình tải cấu hình bảo mật. Vui lòng thử lại sau.
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </main>
      </div>

      {/* MODAL DIALOGS */}
      <CreateOrEditModal
        isOpen={isCreateOrEditOpen}
        onClose={() => setIsCreateOrEditOpen(false)}
        rowToEdit={rowToEdit}
        onSave={handleSaveRow}
      />

      <DetailViewModal
        isOpen={selectedRowDetail !== null}
        onClose={() => setSelectedRowDetail(null)}
        row={selectedRowDetail}
        onOpenEdit={(row) => handleOpenEdit(row)}
      />

      {/* AVA Assistant Right Side Panel */}
      <AvaPanel
        isOpen={isAvaOpen}
        onClose={() => setIsAvaOpen(false)}
        messages={avaMessages}
        onSendMessage={handleSendMessage}
        isTyping={isTyping}
      />
    </div>
  );
}

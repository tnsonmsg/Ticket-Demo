import React, { useState, useRef, useEffect } from 'react';
import { Grid, Settings, Bell, HelpCircle, MoreVertical, Search, User, Key, Shield, Globe, LogOut, Ticket, MessageSquare, Lightbulb, X, Send, Sparkles } from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  currentUser: UserProfile;
  onOpenSettings: () => void;
  isAvaOpen: boolean;
  setIsAvaOpen: (open: boolean) => void;
  avaMessages: Array<{ sender: 'user' | 'ava'; text: string; time: string }>;
  setAvaMessages: React.Dispatch<React.SetStateAction<Array<{ sender: 'user' | 'ava'; text: string; time: string }>>>;
  isTyping: boolean;
  setIsTyping: (typing: boolean) => void;
}

export default function Header({ 
  currentUser, 
  onOpenSettings,
  isAvaOpen,
  setIsAvaOpen,
  avaMessages,
  setAvaMessages,
  isTyping,
  setIsTyping
}: HeaderProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [avaMessages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || chatInput.trim();
    if (!text) return;

    if (!textToSend) {
      setChatInput('');
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

    // Add user message
    setAvaMessages(prev => [...prev, { sender: 'user', text, time: timeStr }]);
    setIsTyping(true);

    // AI Response Simulation
    setTimeout(() => {
      setIsTyping(false);
      let reply = '';
      const lowercaseText = text.toLowerCase();

      if (lowercaseText.includes('giao ban') || lowercaseText.includes('tuần') || lowercaseText.includes('báo cáo')) {
        reply = '📊 **Báo cáo giao ban tuần mới nhất:**\n- **Hiệu quả chatbot**: Đạt tỷ lệ phản hồi ngay **72%** (vượt chỉ tiêu 2%), tỷ lệ thành công tổng thể đạt **94.8%**.\n- **CSAT khách hàng**: Đạt **92.4%** điểm hài lòng tuyệt đối.\n- **Tổng lượng ticket tồn**: Giảm **12%** so với tuần trước nhờ thuật toán điều phối tự động.';
      } else if (lowercaseText.includes('csat') || lowercaseText.includes('hài lòng') || lowercaseText.includes('đánh giá')) {
        reply = '🌟 **Kết quả đánh giá CSAT của khách hàng:**\n- **Sản phẩm dẫn đầu**: **Demo AMIS CRM** đạt tỷ lệ hài lòng cao nhất với **94.2%**.\n- **Demo SME**: Theo sát với **91.8%** phản hồi tích cực.\n- **Góp ý tiêu biểu**: Khách hàng đánh giá rất cao độ trễ phản hồi thấp (<120ms) của hệ thống chatbot thông minh.';
      } else if (lowercaseText.includes('yêu cầu') || lowercaseText.includes('tồn đọng') || lowercaseText.includes('ticket') || lowercaseText.includes('phòng ban')) {
        reply = '⚠️ **Tình hình phân bổ ticket và tồn đọng tại các phòng ban:**\n- **Phòng Hỗ trợ Hà Nội**: Đang chịu tải lớn nhất với **50 tickets** chờ xử lý (Chờ đầu mối: 15, Chờ nhân viên: 25, Chờ bảo trì: 10).\n- **Phòng Hỗ trợ TP.HCM**: Có **28 tickets** đang tồn.\n- **Phòng Phát triển AMIS**: Hiện chỉ còn **12 tickets** kỹ thuật chưa đóng.';
      } else {
        reply = '🤖 Tôi đã tiếp nhận thông tin từ bạn. Với vai trò là **Trợ lý số AVA**, tôi đang liên tục giám sát toàn bộ các chỉ số vận hành của hệ thống Demo Ticket. Tôi luôn sẵn sàng cung cấp các phân tích số liệu trực quan để giúp ban điều hành đưa ra quyết định tối ưu nhất!';
      }

      setAvaMessages(prev => [...prev, { sender: 'ava', text: reply, time: timeStr }]);
    }, 800);
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-[48px] bg-white border-b border-[#E9EAEB] z-40 flex items-center justify-between px-4">
      {/* Left side */}
      <div className="flex items-center gap-3">
        <button className="text-[#717680] hover:text-[#3B52E3] transition-colors cursor-pointer" title="Hệ thống">
          <Grid size={20} />
        </button>
        <div className="flex items-center gap-2 select-none">
          {/* Brand Logo matching specification */}
          <div className="w-[30px] h-[30px] rounded-[8px] bg-[#3B52E3] flex items-center justify-center text-white shadow-sm">
            <Ticket size={16} className="transform rotate-[-30deg]" />
          </div>
          <span className="font-semibold text-base text-[#101828] font-sans tracking-tight">
            Demo Ticket
          </span>
        </div>
      </div>

      {/* Middle Search bar */}
      <div className="flex-1 max-w-md mx-8 relative hidden md:block">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={16} className="text-[#717680]" />
        </div>
        <input
          type="text"
          placeholder="Tìm kiếm nhanh tính năng, báo cáo, yêu cầu..."
          className="w-full h-[32px] bg-gray-50 border border-[#D5D7DA] rounded-[8px] pl-9 pr-3 text-[13px] text-[#101828] placeholder-[#A4A7AE] focus:outline-none focus:border-[#3B52E3] focus:bg-white transition-all font-sans"
        />
      </div>

      {/* Right side Actions */}
      <div className="flex items-center gap-2.5">
        {/* AVA Bot Button with exact styling (Blue gradient, bear/robot head design) */}
        <button 
          onClick={() => setIsAvaOpen(true)}
          className="w-[32px] h-[32px] rounded-full bg-gradient-to-tr from-[#2563EB] to-[#38BDF8] flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer relative group"
          title="Trợ lý ảo AVA (Agent Ticket)"
        >
          {/* Custom SVG Panda/Bear Robot AVA Head */}
          <svg viewBox="0 0 100 100" className="w-[20px] h-[20px]">
            {/* Ears */}
            <circle cx="28" cy="30" r="14" fill="#0F172A" />
            <circle cx="72" cy="30" r="14" fill="#0F172A" />
            <circle cx="28" cy="30" r="7" fill="#38BDF8" />
            <circle cx="72" cy="30" r="7" fill="#38BDF8" />
            {/* Face base */}
            <rect x="20" y="28" width="60" height="50" rx="22" fill="#FFFFFF" />
            {/* Eye patches */}
            <ellipse cx="36" cy="52" rx="10" ry="12" fill="#0F172A" transform="rotate(-6, 36, 52)" />
            <ellipse cx="64" cy="52" rx="10" ry="12" fill="#0F172A" transform="rotate(6, 64, 52)" />
            {/* Eyes */}
            <circle cx="36" cy="52" r="4.5" fill="#38BDF8" />
            <circle cx="64" cy="52" r="4.5" fill="#38BDF8" />
            <circle cx="34" cy="50" r="1.5" fill="#FFFFFF" />
            <circle cx="62" cy="50" r="1.5" fill="#FFFFFF" />
            {/* Nose */}
            <polygon points="46,62 54,62 50,66" fill="#0F172A" />
          </svg>
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white animate-pulse"></span>
        </button>

        {/* Chat message blue icon */}
        <button className="w-[32px] h-[32px] flex items-center justify-center rounded-[8px] text-[#3B52E3] hover:bg-[#EEF2FF] transition-colors cursor-pointer" title="Tin nhắn">
          <MessageSquare size={18} />
        </button>

        {/* Notification bell with real 99+ badge */}
        <button className="w-[32px] h-[32px] flex items-center justify-center rounded-[8px] text-[#717680] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-colors relative cursor-pointer" title="Thông báo">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1.5 bg-[#EF5656] text-white font-sans font-bold text-[8px] px-1 py-0.5 rounded-full min-w-[17px] h-[13px] flex items-center justify-center leading-none">
            99+
          </span>
        </button>

        {/* Help Circle */}
        <button className="w-[32px] h-[32px] flex items-center justify-center rounded-[8px] text-[#717680] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-colors cursor-pointer" title="Trợ giúp">
          <HelpCircle size={18} />
        </button>

        {/* Ellipsis/More */}
        <button className="w-[32px] h-[32px] flex items-center justify-center rounded-[8px] text-[#717680] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-colors cursor-pointer" title="Mở rộng">
          <MoreVertical size={18} />
        </button>

        {/* Orange Lightbulb/Book Icon */}
        <button className="w-[32px] h-[32px] flex items-center justify-center rounded-[8px] text-[#FBBF24] hover:bg-[#FEF3C7] hover:text-[#D97706] transition-colors cursor-pointer" title="Ý kiến sáng kiến">
          <Lightbulb size={18} />
        </button>

        {/* User Profile Dropdown */}
        <div className="relative ml-1">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="w-[32px] h-[32px] rounded-full overflow-hidden border border-[#D5D7DA] hover:border-[#3B52E3] focus:outline-none transition-all cursor-pointer"
          >
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </button>

          {showDropdown && (
            <>
              {/* Overlay background to close */}
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowDropdown(false)}
              ></div>

              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl border border-[#D5D7DA] shadow-lg py-4 z-50 animate-fade-in">
                {/* User Header */}
                <div className="flex flex-col items-center px-4 pb-4 border-b border-[#E9EAEB]">
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="w-16 h-16 rounded-full border border-[#D5D7DA] object-cover mb-2"
                    referrerPolicy="no-referrer"
                  />
                  <h4 className="font-semibold text-sm text-[#101828] font-sans">
                    {currentUser.name}
                  </h4>
                  <p className="text-[12px] text-[#717680] font-sans">
                    {currentUser.email}
                  </p>
                </div>

                {/* List Items */}
                <div className="py-2">
                  <button className="w-full px-4 py-2.5 flex items-center gap-3 text-left text-[13px] text-[#101828] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-all font-sans cursor-pointer">
                    <Key size={16} className="text-[#717680]" />
                    Đổi mật khẩu
                  </button>
                  <button 
                    onClick={() => {
                      onOpenSettings();
                      setShowDropdown(false);
                    }}
                    className="w-full px-4 py-2.5 flex items-center gap-3 text-left text-[13px] text-[#101828] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-all font-sans cursor-pointer"
                  >
                    <Settings size={16} className="text-[#717680]" />
                    Cấu hình hệ thống
                  </button>
                  <button className="w-full px-4 py-2.5 flex items-center gap-3 text-left text-[13px] text-[#101828] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-all font-sans cursor-pointer">
                    <Shield size={16} className="text-[#717680]" />
                    Thiết lập bảo mật
                  </button>
                  <button className="w-full px-4 py-2.5 flex items-center gap-3 text-left text-[13px] text-[#101828] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-all font-sans cursor-pointer">
                    <Globe size={16} className="text-[#717680]" />
                    Đổi ngôn ngữ (Tiếng Việt)
                  </button>
                </div>

                <div className="border-t border-[#E9EAEB] pt-2">
                  <button className="w-full px-4 py-2.5 flex items-center gap-3 text-left text-[13px] text-red-600 hover:bg-red-50 transition-all font-sans cursor-pointer">
                    <LogOut size={16} />
                    Đăng xuất
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}


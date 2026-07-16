import React, { useState, useRef, useEffect } from 'react';
import { X, ChevronLeft, Send, MoreVertical, ChevronDown, ChevronUp, Plus } from 'lucide-react';

export interface AvaMessage {
  sender: 'user' | 'ava';
  text: string;
  time: string;
  thought?: string;
}

interface AvaPanelProps {
  isOpen: boolean;
  onClose: () => void;
  messages: AvaMessage[];
  onSendMessage: (text: string) => void;
  isTyping: boolean;
}

// Custom table renderer for markdown tables
const TableRenderer = ({ lines }: { lines: string[] }) => {
  // Parse lines: filter out divider lines like |---|---|
  const tableData = lines
    .map(line => line.trim().split('|').map(cell => cell.trim()).filter((_, i, arr) => i > 0 && i < arr.length - 1))
    .filter(row => row.length > 0 && !row.every(cell => cell.startsWith('-')));

  if (tableData.length === 0) return null;

  const headers = tableData[0];
  const bodyRows = tableData.slice(1);

  return (
    <div className="overflow-x-auto my-3.5 border border-[#E9EAEB] rounded-xl shadow-xs">
      <table className="w-full text-left text-[11.5px] font-sans border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-[#E9EAEB]">
            {headers.map((h, i) => (
              <th key={i} className="py-2.5 px-3 font-semibold text-slate-700">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E9EAEB] bg-white">
          {bodyRows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-slate-50/40 transition-colors">
              {row.map((cell, cIdx) => {
                let textClass = "text-[#344054]";
                let badgeClass = "";
                
                // Styling specific statuses based on Vietnamese labels in screenshot
                if (cell.includes("Rất tốt")) {
                  badgeClass = "bg-[#ECFDF3] text-[#027A48] border border-[#ABEFC6] font-semibold rounded-full px-2 py-0.5 inline-block text-[10px]";
                } else if (cell === "Tốt") {
                  badgeClass = "bg-[#EFF8FF] text-[#175CD3] border border-[#B2DDFF] font-semibold rounded-full px-2 py-0.5 inline-block text-[10px]";
                } else if (cell === "Không kết luận được" || cell.includes("Không có dữ liệu")) {
                  badgeClass = "bg-slate-50 text-slate-500 border border-slate-200 rounded-full px-2 py-0.5 inline-block text-[10px]";
                } else if (cIdx === 0) {
                  textClass = "font-semibold text-slate-800";
                } else if (cIdx === 1) {
                  textClass = "font-bold text-[#3B52E3]";
                }
                
                return (
                  <td key={cIdx} className="py-2 px-3 align-middle">
                    {badgeClass ? (
                      <span className={badgeClass}>{cell}</span>
                    ) : (
                      <span className={textClass}>
                        {cell.split('**').map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-bold">{part}</strong> : part)}
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Reasoning thought process block
const ReasoningBlock = ({ thought }: { thought?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  if (!thought) return null;

  return (
    <div className="mb-2.5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-sans font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-all cursor-pointer select-none active:scale-98"
      >
        <span>Đã hoàn tất suy luận</span>
        {isOpen ? <ChevronUp size={12} className="text-slate-500" /> : <ChevronDown size={12} className="text-slate-500" />}
      </button>
      
      {isOpen && (
        <div className="mt-1.5 p-3 rounded-lg border border-[#E9EAEB] bg-[#FAFAFA] font-mono text-[11px] text-slate-500 leading-relaxed whitespace-pre-line shadow-2xs animate-fade-in">
          {thought}
        </div>
      )}
    </div>
  );
};

export default function AvaPanel({ isOpen, onClose, messages, onSendMessage, isTyping }: AvaPanelProps) {
  const [inputValue, setInputValue] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  if (!isOpen) return null;

  const handleSend = () => {
    if (!inputValue.trim()) return;
    onSendMessage(inputValue.trim());
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const renderFormattedText = (line: string) => {
    if (!line.includes('**')) return line;
    const parts = line.split('**');
    return (
      <>
        {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-bold text-[#101828]">{part}</strong> : part)}
      </>
    );
  };

  const parseAndRenderMessage = (text: string) => {
    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    let currentTableLines: string[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.trim().startsWith('|')) {
        currentTableLines.push(line);
      } else {
        if (currentTableLines.length > 0) {
          elements.push(<TableRenderer key={`table-${i}`} lines={currentTableLines} />);
          currentTableLines = [];
        }
        
        const trimmed = line.trim();
        if (trimmed === '') {
          continue;
        }

        if (trimmed.startsWith('1)') || trimmed.startsWith('2)') || trimmed.startsWith('3)') || trimmed.startsWith('###')) {
          const cleanText = trimmed.replace('###', '').trim();
          elements.push(
            <h4 key={`h-${i}`} className="text-sm font-bold text-[#101828] mt-4 mb-2 font-sans">
              {renderFormattedText(cleanText)}
            </h4>
          );
        } else if (trimmed.startsWith('####')) {
          const cleanText = trimmed.replace('####', '').trim();
          elements.push(
            <h5 key={`h5-${i}`} className="text-xs font-semibold text-slate-700 mt-2.5 mb-1 font-sans">
              {renderFormattedText(cleanText)}
            </h5>
          );
        } else {
          elements.push(
            <p key={`p-${i}`} className="text-[13px] text-[#344054] mb-2 leading-relaxed font-sans">
              {renderFormattedText(line)}
            </p>
          );
        }
      }
    }

    if (currentTableLines.length > 0) {
      elements.push(<TableRenderer key="table-final" lines={currentTableLines} />);
    }

    return <div className="space-y-0.5">{elements}</div>;
  };

  return (
    <aside className="fixed right-0 top-[48px] bottom-0 w-[420px] bg-white border-l border-[#E9EAEB] shadow-lg flex flex-col z-30 animate-slide-in">
      
      {/* Header Panel */}
      <div className="p-3 border-b border-[#E9EAEB] flex items-center justify-between bg-white select-none">
        <div className="flex items-center gap-2">
          {/* Back Button */}
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            title="Quay lại"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Avatar of AVA with gradient background and soldier robot face */}
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#3B52E3] to-[#8B5CF6] flex items-center justify-center shadow-xs flex-shrink-0">
            <svg viewBox="0 0 100 100" className="w-[20px] h-[20px] text-white">
              <defs>
                <linearGradient id="coolRobotGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#e0e7ff" />
                </linearGradient>
              </defs>
              <rect x="20" y="32" width="60" height="46" rx="16" fill="url(#coolRobotGrad)" />
              {/* Glasses/visor */}
              <rect x="24" y="42" width="52" height="18" rx="9" fill="#1E1B4B" />
              <rect x="27" y="45" width="46" height="12" rx="6" fill="#00E5FF" opacity="0.9" />
              {/* Headphones cups */}
              <rect x="14" y="38" width="8" height="24" rx="4" fill="#1E293B" />
              <rect x="78" y="38" width="8" height="24" rx="4" fill="#1E293B" />
              <path d="M22 36 C 22 20, 78 20, 78 36" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
              {/* Smile / Mouth */}
              <path d="M44 65 Q 50 69, 56 65" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[#101828] font-sans flex items-center gap-1">
              AVA Ticket
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping"></span>
            </h3>
            <p className="text-[11px] text-slate-400 font-sans truncate w-[220px]" title="Trợ lý giải đáp, quản lý và phân tích yêu cầu của khách hàng">
              Trợ lý giải đáp, quản lý và phân tích yêu cầu của khách h...
            </p>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1">
          <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-700 transition-colors cursor-pointer">
            <MoreVertical size={16} />
          </button>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            title="Đóng"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8FAFC]">
        {/* Date divider */}
        <div className="flex justify-center select-none">
          <span className="px-3 py-1 bg-[#EEF2FF] text-[#3B52E3] text-[11px] font-sans font-semibold rounded-full shadow-2xs">
            Hôm nay
          </span>
        </div>

        {messages.map((msg, index) => (
          <div 
            key={index}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} animate-fade-in`}
          >
            {/* Header / Name */}
            <div className="flex items-center gap-1.5 mb-1 text-[11px] font-sans">
              {msg.sender === 'ava' && (
                <>
                  <span className="font-bold text-[#344054]">AVA Ticket (Beta)</span>
                  <span className="text-slate-400">•</span>
                </>
              )}
              <span className="text-slate-400">{msg.time}</span>
            </div>

            {/* Content layout */}
            <div className="flex gap-2 max-w-[95%]">
              {msg.sender === 'ava' && (
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#3B52E3] to-[#8B5CF6] flex items-center justify-center shadow-2xs flex-shrink-0 mt-0.5">
                  <svg viewBox="0 0 100 100" className="w-[13px] h-[13px] text-white">
                    <rect x="20" y="32" width="60" height="46" rx="16" fill="currentColor" />
                    <rect x="25" y="42" width="50" height="16" rx="8" fill="#1E1B4B" />
                    <circle cx="38" cy="50" r="3.5" fill="#00E5FF" />
                    <circle cx="62" cy="50" r="3.5" fill="#00E5FF" />
                    <path d="M45 65 Q 50 68, 55 65" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
                  </svg>
                </div>
              )}

              <div className={`rounded-[14px] p-3 text-[13px] font-sans shadow-2xs ${
                msg.sender === 'user' 
                  ? 'bg-[#3B52E3] text-white rounded-tr-none' 
                  : 'bg-white border border-[#E9EAEB] text-[#101828] rounded-tl-none leading-relaxed'
              }`}>
                {msg.sender === 'ava' && msg.thought && (
                  <ReasoningBlock thought={msg.thought} />
                )}
                {msg.sender === 'user' ? (
                  <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                ) : (
                  parseAndRenderMessage(msg.text)
                )}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex flex-col items-start animate-fade-in">
            <div className="flex items-center gap-1.5 mb-1 text-[11px] font-sans">
              <span className="font-bold text-[#344054]">AVA Ticket (Beta)</span>
              <span className="text-slate-400">• Đang trả lời...</span>
            </div>
            <div className="flex gap-2 max-w-[85%]">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#3B52E3] to-[#8B5CF6] flex items-center justify-center shadow-2xs flex-shrink-0 mt-0.5">
                <svg viewBox="0 0 100 100" className="w-[13px] h-[13px] text-white animate-pulse">
                  <rect x="20" y="32" width="60" height="46" rx="16" fill="currentColor" />
                  <rect x="25" y="42" width="50" height="16" rx="8" fill="#1E1B4B" />
                </svg>
              </div>
              <div className="bg-white border border-[#E9EAEB] rounded-[14px] rounded-tl-none p-3.5 shadow-2xs">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-[#3B52E3] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-[#3B52E3] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-[#3B52E3] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="p-3 bg-white border-t border-[#E9EAEB] space-y-2 select-none">
        <span className="text-[10px] font-bold text-[#717680] uppercase tracking-wider block font-sans">Đề xuất phân tích:</span>
        <div className="flex flex-wrap gap-1.5">
          {[
            { text: '📊 Báo cáo 1 trang', query: 'Báo cáo 1 trang' },
            { text: '🌟 Phân tích CSAT', query: 'Phân tích CSAT' },
            { text: '⏱️ Phân tích ART', query: 'Phân tích ART' }
          ].map((prompt, pIdx) => (
            <button
              key={pIdx}
              onClick={() => onSendMessage(prompt.query)}
              className="text-[11px] font-sans font-semibold text-[#3B52E3] bg-[#EEF2FF] hover:bg-[#3B52E3] hover:text-white border border-[#3B52E3]/20 hover:border-transparent px-2.5 py-1.5 rounded-full transition-all cursor-pointer shadow-3xs active:scale-95"
            >
              {prompt.text}
            </button>
          ))}
        </div>
      </div>

      {/* Input Bar */}
      <div className="p-3 border-t border-[#E9EAEB] bg-white flex items-center gap-2">
        <div className="flex-1 flex items-center gap-2 bg-[#F2F4F7] border border-[#D5D7DA] rounded-full px-3 py-1.5 focus-within:border-[#3B52E3] focus-within:bg-white transition-all">
          <button 
            onClick={() => alert('Đính kèm tập tin phân tích')}
            className="w-6 h-6 bg-slate-200/60 hover:bg-slate-300/60 text-slate-500 hover:text-slate-800 flex items-center justify-center rounded-full transition-colors cursor-pointer"
            title="Đính kèm"
          >
            <Plus size={14} />
          </button>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Hỏi tôi bất cứ điều gì..."
            className="flex-1 bg-transparent text-[13px] text-[#101828] placeholder-[#667085] focus:outline-none font-sans"
          />
        </div>
        
        {/* Send button styled like the float-gradient AVA logo */}
        <button
          onClick={handleSend}
          className="w-9 h-9 bg-gradient-to-tr from-[#3B52E3] to-[#8B5CF6] hover:brightness-110 text-white flex items-center justify-center rounded-full shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer flex-shrink-0"
          title="Gửi câu hỏi"
        >
          <Send size={15} />
        </button>
      </div>
    </aside>
  );
}

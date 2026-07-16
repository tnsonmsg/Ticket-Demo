import React, { useState } from 'react';
import { Home, BarChart2, Users, Briefcase, Settings, ChevronLeft, ChevronRight } from 'lucide-react';

export interface SidebarMenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size: number; className?: string }>;
}

interface SidebarProps {
  activeMenuId: string;
  onChangeMenu: (id: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  activeSubTab?: string;
  onChangeSubTab?: (id: string) => void;
}

export default function Sidebar({
  activeMenuId,
  onChangeMenu,
  isCollapsed,
  onToggleCollapse,
  activeSubTab = 'yeucau',
  onChangeSubTab
}: SidebarProps) {
  const [isHoveringTongQuan, setIsHoveringTongQuan] = useState(false);

  const menuItems: SidebarMenuItem[] = [
    { id: 'tongquan', label: 'Tổng quan', icon: Home },
    { id: 'baocao', label: 'Báo cáo', icon: BarChart2 },
    { id: 'nguoidung', label: 'Người dùng', icon: Users },
    { id: 'congcu', label: 'Công cụ', icon: Briefcase },
    { id: 'thietlap', label: 'Thiết lập', icon: Settings },
  ];

  const flyoutItems = [
    { id: 'yeucau', label: 'Số lượng yêu cầu', type: 'subtab' },
    { id: 'survey', label: 'Đánh giá khách hàng', type: 'subtab' },
    { id: 'weekly', label: 'Báo cáo giao ban tuần', type: 'subtab' },
  ];

  const handleFlyoutClick = (item: { id: string; type: string }) => {
    if (item.type === 'subtab') {
      onChangeMenu('tongquan');
      if (onChangeSubTab) {
        onChangeSubTab(item.id);
      }
    } else if (item.type === 'menu') {
      onChangeMenu(item.id);
    }
    setIsHoveringTongQuan(false);
  };

  return (
    <div
      style={{ width: isCollapsed ? '56px' : '220px' }}
      className="fixed left-0 top-[48px] bottom-0 bg-[#1E253A] border-r border-[#151B2E] flex flex-col justify-between transition-all duration-300 z-30 select-none"
    >
      {/* Menu List */}
      <nav className="flex-1 py-3 px-2 space-y-1 overflow-visible">
        {menuItems.map((item) => {
          const isActive = activeMenuId === item.id;
          const IconComponent = item.icon;
          const isTongQuan = item.id === 'tongquan';

          // Render active or hover background
          const activeClass = isActive
            ? 'bg-[#3B52E3] text-white font-medium shadow-[0_2px_8px_0_rgba(59,82,227,0.2)]'
            : 'text-[#94A3B8] hover:bg-[#2D354F] hover:text-white';

          return (
            <div
              key={item.id}
              className="relative"
              onMouseEnter={() => {
                if (isTongQuan) setIsHoveringTongQuan(true);
              }}
              onMouseLeave={() => {
                if (isTongQuan) setIsHoveringTongQuan(false);
              }}
            >
              <button
                onClick={() => {
                  onChangeMenu(item.id);
                  if (item.id === 'thietlap' && onChangeSubTab) {
                    // default when clicking thietlap
                  }
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] transition-all duration-200 font-sans cursor-pointer ${activeClass}`}
                title={isCollapsed ? item.label : undefined}
              >
                <IconComponent
                  size={18}
                  className="transition-colors"
                />

                {!isCollapsed && (
                  <span className="text-[13px] font-sans">
                    {item.label}
                  </span>
                )}
              </button>

              {/* FLYOUT MENU FOR TỔNG QUAN */}
              {isTongQuan && isHoveringTongQuan && (
                <div
                  onMouseEnter={() => setIsHoveringTongQuan(true)}
                  onMouseLeave={() => setIsHoveringTongQuan(false)}
                  className="absolute left-full top-0 pl-2 w-[228px] z-50 animate-fade-in text-left flex flex-col"
                >
                  <div className="bg-white border border-[#D5D7DA] rounded-[12px] shadow-[0_4px_20px_rgba(0,0,0,0.15)] py-2 flex flex-col overflow-hidden">
                    {flyoutItems.map((flyItem) => {
                      // Determine if active
                      let isFlyActive = false;
                      if (flyItem.type === 'subtab') {
                        isFlyActive = activeMenuId === 'tongquan' && activeSubTab === flyItem.id;
                      } else {
                        isFlyActive = activeMenuId === flyItem.id;
                      }

                      return (
                        <button
                          key={flyItem.id}
                          onClick={() => handleFlyoutClick(flyItem)}
                          className={`w-full text-left px-4 py-2.5 text-[13px] font-sans transition-all duration-150 border-none outline-none cursor-pointer ${
                            isFlyActive
                              ? 'bg-[#EEF2FF] text-[#3B52E3] font-medium'
                              : 'bg-white text-[#101828] hover:bg-[#EEF2FF] hover:text-[#3B52E3]'
                          }`}
                        >
                          {flyItem.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Toggle Collapse Button on the bottom of dark sidebar */}
      <div className="p-2 border-t border-[#2D354F] flex justify-end">
        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded-[8px] border border-[#2D354F] text-[#94A3B8] hover:bg-[#2D354F] hover:text-white transition-all cursor-pointer flex items-center justify-center"
          title={isCollapsed ? "Mở rộng menu" : "Thu gọn menu"}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </div>
  );
}

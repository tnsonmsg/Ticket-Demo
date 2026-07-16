import React, { useState } from 'react';
import { RefreshCw, Plus, FileSpreadsheet, ChevronDown, Calendar, Lock } from 'lucide-react';
import { DeptStatusRow } from '../types';
import TicketTable from './TicketTable';
import { weekSnapshots } from '../mockData';

interface OverviewTabProps {
  rows: DeptStatusRow[];
  onOpenDetail: (row: DeptStatusRow) => void;
  onOpenEdit: (row: DeptStatusRow) => void;
  onOpenCreate: () => void;
  onDeleteRow: (id: string) => void;
  selectedWeekId: string;
  onWeekChange: (id: string) => void;
}

export default function OverviewTab({
  rows,
  onOpenDetail,
  onOpenEdit,
  onOpenCreate,
  onDeleteRow,
  selectedWeekId,
  onWeekChange
}: OverviewTabProps) {
  const [selectedBlock, setSelectedBlock] = useState('khoihotro');
  const [timeframe, setTimeframe] = useState('7days');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Totals calculations
  const totalWaiting = rows.reduce((sum, r) => sum + r.waitingDetail.total, 0);
  const totalProcessing = rows.reduce((sum, r) => sum + r.processing, 0);
  const totalResolved = rows.reduce((sum, r) => sum + r.resolved, 0);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      
      {/* 3 Large KPI blocks: Red, Blue, Green precisely as in Screenshot 1 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Waiting Card (Red/Coral block) */}
        <div className="bg-[#EF5656] text-white rounded-lg p-5 shadow-md flex flex-col justify-between h-[100px] select-none">
          <span className="text-[13px] opacity-90 font-sans tracking-wide">Chờ xử lý</span>
          <span className="text-3xl font-extrabold font-sans tracking-tight">
            {totalWaiting.toLocaleString('vi-VN')}
          </span>
        </div>

        {/* Processing Card (Blue block) */}
        <div className="bg-[#4969C3] text-white rounded-lg p-5 shadow-md flex flex-col justify-between h-[100px] select-none">
          <span className="text-[13px] opacity-90 font-sans tracking-wide">Đang xử lý</span>
          <span className="text-3xl font-extrabold font-sans tracking-tight">
            {totalProcessing.toLocaleString('vi-VN')}
          </span>
        </div>

        {/* Resolved Card (Green block) */}
        <div className="bg-[#1D8C31] text-white rounded-lg p-5 shadow-md flex flex-col justify-between h-[100px] select-none">
          <span className="text-[13px] opacity-90 font-sans tracking-wide">Đã xử lý</span>
          <span className="text-3xl font-extrabold font-sans tracking-tight">
            {totalResolved.toLocaleString('vi-VN')}
          </span>
        </div>
      </div>

      {/* Selectors and Action area */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Title */}
        <div>
          <h4 className="text-[15px] font-bold text-[#101828] font-sans">
            Tình hình xử lý và điều phối theo phòng ban
          </h4>
          <p className="text-xs text-[#717680] font-sans mt-0.5">
            Phân tích số liệu chờ và giải quyết ticket của từng khối phòng ban liên quan
          </p>
        </div>

        {/* Right filters & additions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Week Selector */}
          <div className="relative">
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#3B52E3]">
              <Calendar size={14} />
            </span>
            <select
              value={selectedWeekId}
              onChange={(e) => onWeekChange(e.target.value)}
              className="appearance-none h-[32px] pl-8 pr-8 bg-white border border-[#D5D7DA] rounded-[8px] text-[13px] text-[#101828] font-sans font-semibold focus:outline-none focus:border-[#3B52E3] cursor-pointer"
            >
              {weekSnapshots.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} {w.isCurrent ? '(Hiện tại)' : `(${w.dateRange})`}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#717680] pointer-events-none" />
          </div>

          {/* Block Selector */}
          <div className="relative">
            <select
              value={selectedBlock}
              onChange={(e) => setSelectedBlock(e.target.value)}
              className="appearance-none h-[32px] pl-3 pr-8 bg-white border border-[#D5D7DA] rounded-[8px] text-[13px] text-[#101828] font-sans font-medium focus:outline-none focus:border-[#3B52E3] cursor-pointer"
            >
              <option value="khoihotro">Khối hỗ trợ và chăm sóc khách hàng</option>
              <option value="khoicongnghe">Khối nghiên cứu phát triển (R&D)</option>
              <option value="khoihoatdong">Khối văn phòng & vận hành</option>
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#717680] pointer-events-none" />
          </div>

          {/* Time Selector */}
          <div className="relative">
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="appearance-none h-[32px] pl-3 pr-8 bg-white border border-[#D5D7DA] rounded-[8px] text-[13px] text-[#101828] font-sans font-medium focus:outline-none focus:border-[#3B52E3] cursor-pointer"
            >
              <option value="7days">7 ngày gần đây</option>
              <option value="thismonth">Tháng này</option>
              <option value="thisquarter">Quý này</option>
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#717680] pointer-events-none" />
          </div>

          {/* Action button: Create item */}
          <button
            onClick={selectedWeekId === 'week-current' ? onOpenCreate : undefined}
            disabled={selectedWeekId !== 'week-current'}
            className={`h-[32px] px-3 rounded-[8px] text-[13px] font-sans font-medium flex items-center gap-1 transition-all shadow-sm ${
              selectedWeekId === 'week-current'
                ? 'bg-[#3B52E3] hover:bg-[#2F44C5] text-white cursor-pointer'
                : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed shadow-none'
            }`}
          >
            <Plus size={15} />
            <span>Thêm mới</span>
          </button>
        </div>
      </div>

      {/* Warning Alert if historical week selected */}
      {selectedWeekId !== 'week-current' && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_2px_8px_0_rgba(245,158,11,0.05)] animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 shrink-0">
              <Lock size={16} />
            </div>
            <div>
              <h5 className="text-[13px] font-bold text-amber-800">
                Đang xem dữ liệu lịch sử đã chụp lại ({weekSnapshots.find(w => w.id === selectedWeekId)?.name})
              </h5>
              <p className="text-xs text-amber-600 mt-0.5 font-sans">
                Dữ liệu này được tự động sao lưu cố định. Bạn không thể thêm mới, sửa hay xóa trong chế độ xem lịch sử.
              </p>
            </div>
          </div>
          <button 
            onClick={() => onWeekChange('week-current')}
            className="text-xs font-semibold text-amber-800 hover:text-amber-950 bg-amber-100 hover:bg-amber-200/80 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap"
          >
            Trở về Tuần này
          </button>
        </div>
      )}

      {/* Ticket Table */}
      <TicketTable
        rows={rows}
        onOpenDetail={onOpenDetail}
        onOpenEdit={onOpenEdit}
        onDeleteRow={onDeleteRow}
        isReadOnly={selectedWeekId !== 'week-current'}
      />
    </div>
  );
}

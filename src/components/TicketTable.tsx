import React, { useState } from 'react';
import { 
  Search, RefreshCw, Settings, Filter, MoreHorizontal, Eye, Edit3, Trash2, 
  ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, CheckSquare, Square
} from 'lucide-react';
import { DeptStatusRow } from '../types';

interface TicketTableProps {
  rows: DeptStatusRow[];
  onOpenDetail: (row: DeptStatusRow) => void;
  onOpenEdit: (row: DeptStatusRow) => void;
  onDeleteRow: (id: string) => void;
  isReadOnly?: boolean;
}

export default function TicketTable({
  rows,
  onOpenDetail,
  onOpenEdit,
  onDeleteRow,
  isReadOnly = false
}: TicketTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);

  // Filter rows based on search
  const filteredRows = rows.filter(r => 
    r.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const totalRows = filteredRows.length;
  const totalPages = Math.ceil(totalRows / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedRows = filteredRows.slice(startIndex, startIndex + pageSize);

  const handleSelectAll = () => {
    if (selectedIds.length === paginatedRows.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedRows.map(r => r.id));
    }
  };

  const handleSelectRow = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(item => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleClearSelection = () => {
    setSelectedIds([]);
  };

  const fmt = (num: number) => num.toLocaleString('vi-VN');

  return (
    <div className="bg-white rounded-xl border border-[#E9EAEB] shadow-[0_4px_16px_0_rgba(0,0,0,0.04)] flex flex-col min-h-[480px]">
      
      {/* Search and Filters OR Bulk Action Bar (depending on selection) */}
      <div className="h-[56px] border-b border-[#E9EAEB] flex items-center justify-between px-3 shrink-0">
        
        {/* IF ROWS SELECTED: Show Bulk Action Bar replacing search/filter as per layout requirement */}
        {selectedIds.length > 0 ? (
          <div className="flex items-center justify-between w-full">
            {/* Left Section of BulkActionBar */}
            <div className="flex items-center gap-4">
              {/* Recurrent search input inside bulk action bar */}
              <div className="relative w-64 hidden sm:block">
                <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                  <Search size={14} className="text-[#717680]" />
                </span>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Tìm kiếm phòng ban..."
                  className="w-full h-[32px] bg-white border border-[#D5D7DA] rounded-[8px] pl-8 pr-3 text-[13px] text-[#101828] focus:outline-none focus:border-[#3B52E3] font-sans"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[13px] text-[#101828] font-sans">
                  Đã chọn <strong className="font-semibold text-[#3B52E3]">{selectedIds.length}</strong> bản ghi
                </span>
                <button
                  onClick={handleClearSelection}
                  className="text-[13px] text-[#3B52E3] hover:underline font-medium font-sans cursor-pointer ml-1"
                >
                  Bỏ chọn
                </button>
              </div>
            </div>

            {/* Right Section: Group of actions */}
            <div className="flex items-center gap-2">
              <button className="h-[32px] px-3 border border-[#D5D7DA] bg-white text-[#101828] hover:bg-gray-50 rounded-[8px] text-[13px] font-sans font-medium flex items-center gap-1 cursor-pointer">
                Xuất Excel
              </button>
              <button className="h-[32px] px-3 border border-[#D5D7DA] bg-white text-[#101828] hover:bg-gray-50 rounded-[8px] text-[13px] font-sans font-medium flex items-center gap-1 cursor-pointer">
                Đổi trạng thái
              </button>
              <button 
                onClick={() => {
                  selectedIds.forEach(id => onDeleteRow(id));
                  setSelectedIds([]);
                }}
                className="h-[32px] px-3 border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 rounded-[8px] text-[13px] font-sans font-medium flex items-center gap-1 cursor-pointer"
              >
                Xóa đã chọn
              </button>
              <button className="w-[32px] h-[32px] flex items-center justify-center border border-[#D5D7DA] bg-white rounded-[8px] text-[#717680] hover:bg-gray-50 cursor-pointer">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </div>
        ) : (
          /* REGULAR SEARCH & FILTERS BAR */
          <div className="flex items-center justify-between w-full">
            {/* Search Input */}
            <div className="relative w-72 sm:w-96">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={15} className="text-[#717680]" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm kiếm theo phòng ban xử lý..."
                className="w-full h-[32px] bg-[#FAFAFA] border border-[#D5D7DA] rounded-[8px] pl-9 pr-3 text-[13px] text-[#101828] placeholder-[#A4A7AE] focus:outline-none focus:border-[#3B52E3] focus:bg-white transition-all font-sans"
              />
            </div>

            {/* Quick Action Icons */}
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setSearchTerm('')}
                className="w-[32px] h-[32px] flex items-center justify-center rounded-[8px] text-[#717680] hover:bg-[#EEF2FF] hover:text-[#3B52E3] border border-[#D5D7DA] bg-white transition-colors cursor-pointer" 
                title="Tải lại"
              >
                <RefreshCw size={14} />
              </button>
              <button className="w-[32px] h-[32px] flex items-center justify-center rounded-[8px] text-[#717680] hover:bg-[#EEF2FF] hover:text-[#3B52E3] border border-[#D5D7DA] bg-white transition-colors cursor-pointer" title="Cấu hình cột">
                <Settings size={14} />
              </button>
              <button className="w-[32px] h-[32px] flex items-center justify-center rounded-[8px] text-[#717680] hover:bg-[#EEF2FF] hover:text-[#3B52E3] border border-[#D5D7DA] bg-white transition-colors cursor-pointer" title="Bộ lọc nâng cao">
                <Filter size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* TABLE BODY CONTAINER */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-left text-[13px] border-collapse min-w-[900px]">
          {/* Header */}
          <thead>
            <tr className="bg-[#FAFAFA] border-b border-[#E9EAEB] h-[38px]">
              {/* Checkbox column */}
              {!isReadOnly && (
                <th className="w-[44px] pl-4">
                  <button 
                    onClick={handleSelectAll}
                    className="text-[#717680] hover:text-[#3B52E3] focus:outline-none cursor-pointer"
                  >
                    {selectedIds.length === paginatedRows.length && paginatedRows.length > 0 ? (
                      <CheckSquare size={16} className="text-[#3B52E3]" />
                    ) : (
                      <Square size={16} />
                    )}
                  </button>
                </th>
              )}
              <th className="p-3 font-semibold text-[#101828] text-left font-sans">Bộ phận xử lý</th>
              <th className="p-3 font-semibold text-[#101828] text-center font-sans bg-red-50/30">Chờ xử lý (Đầu mối)</th>
              <th className="p-3 font-semibold text-[#101828] text-center font-sans bg-amber-50/30">Chờ xử lý (Nhân viên)</th>
              <th className="p-3 font-semibold text-[#101828] text-center font-sans">Chờ xử lý (Bảo trì)</th>
              <th className="p-3 font-semibold text-[#101828] text-center font-sans font-bold bg-[#EEF2FF]/40 text-[#3B52E3]">Tổng Chờ</th>
              <th className="p-3 font-semibold text-[#101828] text-right font-sans">Đang xử lý</th>
              <th className="p-3 font-semibold text-[#101828] text-right font-sans">Đã xử lý</th>
              <th className="p-3 font-semibold text-[#101828] text-right font-sans">CXL Hôm nay</th>
              <th className="p-3 font-semibold text-[#101828] text-center font-sans w-[100px]">Xu hướng 7N</th>
            </tr>
          </thead>

          {/* Rows */}
          <tbody>
            {paginatedRows.length > 0 ? (
              paginatedRows.map((row) => {
                const isSelected = selectedIds.includes(row.id);
                const isHovered = hoveredRowId === row.id;

                return (
                  <tr
                    key={row.id}
                    onMouseEnter={() => setHoveredRowId(row.id)}
                    onMouseLeave={() => setHoveredRowId(null)}
                    className={`border-b border-[#E9EAEB] h-[48px] transition-colors relative ${
                      isSelected ? 'bg-[#EEF2FF]/40 hover:bg-[#EEF2FF]/60' : 'hover:bg-[#EEF2FF]/20'
                    }`}
                  >
                    {/* Checkbox */}
                    {!isReadOnly && (
                      <td className="pl-4">
                        <button 
                          onClick={() => handleSelectRow(row.id)}
                          className="text-[#717680] hover:text-[#3B52E3] cursor-pointer"
                        >
                          {isSelected ? (
                            <CheckSquare size={16} className="text-[#3B52E3]" />
                          ) : (
                            <Square size={16} />
                          )}
                        </button>
                      </td>
                    )}

                    {/* Department Name with action row overlap on hover */}
                    <td className="p-3 font-sans font-medium text-[#101828] max-w-[240px] truncate relative">
                      <span className="cursor-pointer hover:text-[#3B52E3] transition-colors" onClick={() => onOpenDetail(row)}>
                        {row.department}
                      </span>

                      {/* HOVER ROW ACTION BUTTONS: Appears on row hover */}
                      {isHovered && (
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/95 rounded-md border border-[#D5D7DA] px-2 py-1 flex items-center gap-1.5 shadow-md z-20">
                          {/* 3 primary buttons and more option */}
                          <button
                            onClick={() => onOpenDetail(row)}
                            className="p-1 rounded text-[#717680] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-colors relative group/btn cursor-pointer"
                            title="Xem chi tiết"
                          >
                            <Eye size={14} />
                            <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-1.5 py-0.5 rounded shadow whitespace-nowrap opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none">
                              Xem chi tiết
                            </span>
                          </button>
                          
                          {!isReadOnly && (
                            <>
                              <button
                                onClick={() => onOpenEdit(row)}
                                className="p-1 rounded text-[#717680] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-colors relative group/btn cursor-pointer"
                                title="Sửa bản ghi"
                              >
                                <Edit3 size={14} />
                                <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-1.5 py-0.5 rounded shadow whitespace-nowrap opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none">
                                  Sửa bản ghi
                                </span>
                              </button>

                              <button
                                onClick={() => onDeleteRow(row.id)}
                                className="p-1 rounded text-[#717680] hover:bg-red-50 hover:text-red-600 transition-colors relative group/btn cursor-pointer"
                                title="Xóa dòng"
                              >
                                <Trash2 size={14} />
                                <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-1.5 py-0.5 rounded shadow whitespace-nowrap opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none">
                                  Xóa dòng
                                </span>
                              </button>

                              <button className="p-1 rounded text-[#717680] hover:bg-gray-100 cursor-pointer">
                                <MoreHorizontal size={14} />
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </td>

                    {/* Columns */}
                    <td className="p-3 text-center text-[#717680] font-sans bg-red-50/10">
                      {row.waitingDetail.firstContact > 0 ? fmt(row.waitingDetail.firstContact) : '-'}
                    </td>
                    <td className="p-3 text-center text-[#717680] font-sans bg-amber-50/10">
                      {row.waitingDetail.employee > 0 ? fmt(row.waitingDetail.employee) : '-'}
                    </td>
                    <td className="p-3 text-center text-[#717680] font-sans">
                      {row.waitingDetail.otherDept > 0 ? fmt(row.waitingDetail.otherDept) : '-'}
                    </td>
                    <td className="p-3 text-center font-bold text-[#101828] font-sans bg-[#EEF2FF]/20">
                      {row.waitingDetail.total > 0 ? fmt(row.waitingDetail.total) : '0'}
                    </td>
                    <td className="p-3 text-right text-[#101828] font-sans font-medium">
                      {row.processing > 0 ? fmt(row.processing) : '-'}
                    </td>
                    <td className="p-3 text-right text-[#101828] font-sans font-medium">
                      {row.resolved > 0 ? fmt(row.resolved) : '-'}
                    </td>

                    {/* Today Resolved & comparison tag */}
                    <td className="p-3 text-right">
                      <div className="flex flex-col items-end">
                        <span className="font-semibold text-[#101828]">{fmt(row.todayResolved)}</span>
                        {row.isUp && (
                          <span className="text-[10px] px-1 py-0.2 rounded-sm bg-red-50 text-red-600 border border-red-100 font-sans mt-0.5 font-medium scale-90 origin-right">
                            {row.vsYesterday}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Weekly Waiting Sparkline Trend (using small SVG path) */}
                    <td className="p-2 text-center">
                      {row.weeklyWaitingTrend.length > 0 ? (
                        <div className="w-16 h-6 mx-auto">
                          <svg className="w-full h-full" viewBox="0 0 70 24">
                            <path
                              d={`M ${row.weeklyWaitingTrend.map((val, idx) => {
                                const maxVal = Math.max(...row.weeklyWaitingTrend, 1);
                                const x = (idx / (row.weeklyWaitingTrend.length - 1)) * 60 + 5;
                                const y = 20 - (val / maxVal) * 16;
                                return `${x} ${y}`;
                              }).join(' L ')}`}
                              fill="none"
                              stroke="#EF4444"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                            {/* Tiny end dot */}
                            {(() => {
                              const lastVal = row.weeklyWaitingTrend[row.weeklyWaitingTrend.length - 1];
                              const maxVal = Math.max(...row.weeklyWaitingTrend, 1);
                              const x = 65;
                              const y = 20 - (lastVal / maxVal) * 16;
                              return <circle cx={x} cy={y} r="2" fill="#EF4444" />;
                            })()}
                          </svg>
                        </div>
                      ) : (
                        <span className="text-gray-400 font-mono">-</span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={10} className="p-8 text-center text-gray-400 font-sans">
                  Không tìm thấy phòng ban phù hợp
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* STATIC PAGINATION FOOTER */}
      <div className="h-[44px] bg-[#FAFAFA] border-t border-[#E9EAEB] rounded-b-xl px-4 flex items-center justify-between text-[13px] text-[#717680] shrink-0 font-sans">
        {/* Left: total records */}
        <div className="font-sans">
          Tổng số: <strong className="font-medium text-[#101828]">{totalRows}</strong> phòng ban
        </div>

        {/* Right: navigation & pagesize */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-sans">
            <span>Số dòng/trang:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="h-[28px] border border-[#D5D7DA] bg-white text-[#101828] px-2 rounded-[6px] focus:outline-none focus:border-[#3B52E3] text-[12px] font-sans font-medium"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>

          <div className="text-[12px] font-medium text-[#101828] font-sans">
            {startIndex + 1} – {Math.min(startIndex + pageSize, totalRows)}
          </div>

          <div className="flex items-center gap-0.5">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="w-[28px] h-[28px] flex items-center justify-center rounded-[6px] text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
              title="Trang đầu"
            >
              <ChevronsLeft size={16} />
            </button>
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="w-[28px] h-[28px] flex items-center justify-center rounded-[6px] text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
              title="Trang trước"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="w-[28px] h-[28px] flex items-center justify-center rounded-[6px] text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
              title="Trang sau"
            >
              <ChevronRight size={16} />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="w-[28px] h-[28px] flex items-center justify-center rounded-[6px] text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
              title="Trang cuối"
            >
              <ChevronsRight size={16} />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}

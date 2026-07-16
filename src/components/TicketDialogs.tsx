import React, { useState, useEffect } from 'react';
import { X, Calendar, ArrowLeft, MoreHorizontal, Printer, Edit2 } from 'lucide-react';
import { DeptStatusRow } from '../types';

interface CreateOrEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  rowToEdit: DeptStatusRow | null; // Null means create mode
  onSave: (row: DeptStatusRow) => void;
}

export function CreateOrEditModal({
  isOpen,
  onClose,
  rowToEdit,
  onSave
}: CreateOrEditModalProps) {
  const [department, setDepartment] = useState('');
  const [firstContact, setFirstContact] = useState(0);
  const [employee, setEmployee] = useState(0);
  const [otherDept, setOtherDept] = useState(0);
  const [processing, setProcessing] = useState(0);
  const [resolved, setResolved] = useState(0);
  const [todayResolved, setTodayResolved] = useState(0);

  useEffect(() => {
    if (rowToEdit) {
      setDepartment(rowToEdit.department);
      setFirstContact(rowToEdit.waitingDetail.firstContact);
      setEmployee(rowToEdit.waitingDetail.employee);
      setOtherDept(rowToEdit.waitingDetail.otherDept);
      setProcessing(rowToEdit.processing);
      setResolved(rowToEdit.resolved);
      setTodayResolved(rowToEdit.todayResolved);
    } else {
      setDepartment('');
      setFirstContact(0);
      setEmployee(0);
      setOtherDept(0);
      setProcessing(0);
      setResolved(0);
      setTodayResolved(0);
    }
  }, [rowToEdit, isOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!department.trim()) return;

    const totalWaiting = Number(firstContact) + Number(employee) + Number(otherDept);

    const savedRow: DeptStatusRow = {
      id: rowToEdit ? rowToEdit.id : `dept-${Date.now()}`,
      department,
      waitingDetail: {
        firstContact: Number(firstContact),
        employee: Number(employee),
        otherDept: Number(otherDept),
        total: totalWaiting
      },
      processing: Number(processing),
      resolved: Number(resolved),
      todayResolved: Number(todayResolved),
      vsYesterday: rowToEdit ? rowToEdit.vsYesterday : '↑ 100%',
      isUp: rowToEdit ? rowToEdit.isUp : true,
      weeklyWaitingTrend: rowToEdit ? rowToEdit.weeklyWaitingTrend : [totalWaiting, totalWaiting, totalWaiting, totalWaiting, totalWaiting, totalWaiting, totalWaiting]
    };

    onSave(savedRow);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      {/* Background Overlay */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={onClose}></div>

      {/* Main Modal Container */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 z-10 overflow-hidden transform scale-95 transition-all animate-scale-up border border-[#D5D7DA]">
        
        {/* Header */}
        <div className="h-[62px] px-6 border-b border-[#E9EAEB] flex items-center justify-between">
          <h3 className="text-base font-bold text-[#101828] font-sans">
            {rowToEdit ? 'Chỉnh sửa bộ phận điều phối' : 'Thêm mới bộ phận điều phối'}
          </h3>
          <button
            onClick={onClose}
            className="text-[#717680] hover:text-[#3B52E3] p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-col">
          <div className="p-6 space-y-4 max-h-[460px] overflow-y-auto">
            
            {/* Department Name */}
            <div className="space-y-1.5">
              <label className="block text-[13px] font-medium text-[#101828] font-sans">
                Tên bộ phận/ phòng ban xử lý <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="Ví dụ: Phòng Hỗ trợ Khách hàng Hà Nội..."
                className="w-full h-[32px] px-3 border border-[#D5D7DA] rounded-[8px] text-[13px] focus:outline-none focus:border-[#3B52E3] font-sans"
              />
            </div>

            {/* Waiting Details (Grid 3 cols) */}
            <div className="bg-gray-50/50 p-4 rounded-lg border border-[#E9EAEB] space-y-3">
              <h5 className="text-[12px] font-bold text-[#717680] uppercase tracking-wider font-sans">
                Chi tiết số lượng chờ xử lý
              </h5>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[13px] font-medium text-[#101828] font-sans">
                    Đầu mối (ticket mới)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={firstContact}
                    onChange={(e) => setFirstContact(Number(e.target.value))}
                    className="w-full h-[32px] px-3 border border-[#D5D7DA] rounded-[8px] text-[13px] focus:outline-none focus:border-[#3B52E3] font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[13px] font-medium text-[#101828] font-sans">
                    Nhân viên xử lý
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={employee}
                    onChange={(e) => setEmployee(Number(e.target.value))}
                    className="w-full h-[32px] px-3 border border-[#D5D7DA] rounded-[8px] text-[13px] focus:outline-none focus:border-[#3B52E3] font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[13px] font-medium text-[#101828] font-sans">
                    Bộ phận khác (Bảo trì)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={otherDept}
                    onChange={(e) => setOtherDept(Number(e.target.value))}
                    className="w-full h-[32px] px-3 border border-[#D5D7DA] rounded-[8px] text-[13px] focus:outline-none focus:border-[#3B52E3] font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Running & Resolved (Grid 3 cols) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#101828] font-sans">
                  Số lượng đang xử lý
                </label>
                <input
                  type="number"
                  min="0"
                  value={processing}
                  onChange={(e) => setProcessing(Number(e.target.value))}
                  className="w-full h-[32px] px-3 border border-[#D5D7DA] rounded-[8px] text-[13px] focus:outline-none focus:border-[#3B52E3] font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#101828] font-sans">
                  Tổng số lượng đã xử lý
                </label>
                <input
                  type="number"
                  min="0"
                  value={resolved}
                  onChange={(e) => setResolved(Number(e.target.value))}
                  className="w-full h-[32px] px-3 border border-[#D5D7DA] rounded-[8px] text-[13px] focus:outline-none focus:border-[#3B52E3] font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#101828] font-sans">
                  Xử lý thành công hôm nay
                </label>
                <input
                  type="number"
                  min="0"
                  value={todayResolved}
                  onChange={(e) => setTodayResolved(Number(e.target.value))}
                  className="w-full h-[32px] px-3 border border-[#D5D7DA] rounded-[8px] text-[13px] focus:outline-none focus:border-[#3B52E3] font-mono"
                />
              </div>
            </div>

          </div>

          {/* Footer Action Bar */}
          <div className="h-[56px] px-6 bg-[#FAFAFA] border-t border-[#E9EAEB] flex items-center justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="h-[32px] px-4 border border-[#D5D7DA] bg-white text-[#101828] hover:bg-gray-50 rounded-[8px] text-[13px] font-medium font-sans cursor-pointer transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="h-[32px] px-4 bg-[#3B52E3] hover:bg-[#2F44C5] text-white rounded-[8px] text-[13px] font-medium font-sans cursor-pointer transition-all shadow-sm"
            >
              Lưu thay đổi
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

interface DetailViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  row: DeptStatusRow | null;
  onOpenEdit: (row: DeptStatusRow) => void;
}

export function DetailViewModal({
  isOpen,
  onClose,
  row,
  onOpenEdit
}: DetailViewModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen || !row) return null;

  const fmt = (num: number) => num.toLocaleString('vi-VN');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={onClose}></div>

      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 z-10 overflow-hidden transform scale-95 transition-all animate-scale-up border border-[#D5D7DA]">
        
        {/* Header */}
        <div className="h-[62px] px-6 border-b border-[#E9EAEB] flex items-center justify-between">
          <h3 className="text-base font-bold text-[#101828] font-sans">
            Chi tiết hoạt động phòng ban
          </h3>
          <button
            onClick={onClose}
            className="text-[#717680] hover:text-[#3B52E3] p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[460px] overflow-y-auto">
          
          {/* Section 1: Basic info */}
          <div className="space-y-4">
            <h4 className="text-[12px] font-bold text-[#3B52E3] uppercase tracking-wider font-sans border-b border-[#EEF2FF] pb-1.5">
              Thông tin chung bộ phận
            </h4>
            
            <div className="space-y-1">
              <span className="text-[12px] text-[#717680] font-sans block">Phòng ban xử lý</span>
              <div className="text-[15px] font-semibold text-[#101828] py-1 border-b border-[#D5D7DA]">
                {row.department}
              </div>
            </div>
          </div>

          {/* Section 2: Detailed values with underlined text matching spec */}
          <div className="space-y-4">
            <h4 className="text-[12px] font-bold text-[#3B52E3] uppercase tracking-wider font-sans border-b border-[#EEF2FF] pb-1.5">
              Thống kê số lượng ticket
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <span className="text-[12px] text-[#717680] font-sans block">Chờ xử lý (Đầu mối)</span>
                <div className="text-[14px] text-[#101828] font-mono py-1 border-b border-[#D5D7DA] font-semibold">
                  {fmt(row.waitingDetail.firstContact)} tickets
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[12px] text-[#717680] font-sans block">Chờ xử lý (Nhân viên)</span>
                <div className="text-[14px] text-[#101828] font-mono py-1 border-b border-[#D5D7DA] font-semibold">
                  {fmt(row.waitingDetail.employee)} tickets
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[12px] text-[#717680] font-sans block">Chờ xử lý (Bảo trì)</span>
                <div className="text-[14px] text-[#101828] font-mono py-1 border-b border-[#D5D7DA] font-semibold">
                  {fmt(row.waitingDetail.otherDept)} tickets
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[12px] text-[#717680] font-sans block">Tổng số lượng chờ xử lý</span>
                <div className="text-[14px] text-[#3B52E3] font-mono py-1 border-b border-[#D5D7DA] font-bold">
                  {fmt(row.waitingDetail.total)} tickets
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[12px] text-[#717680] font-sans block">Số lượng đang xử lý</span>
                <div className="text-[14px] text-[#101828] font-mono py-1 border-b border-[#D5D7DA] font-semibold">
                  {fmt(row.processing)} tickets
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[12px] text-[#717680] font-sans block">Số lượng đã giải quyết</span>
                <div className="text-[14px] text-[#101828] font-mono py-1 border-b border-[#D5D7DA] font-semibold">
                  {fmt(row.resolved)} tickets
                </div>
              </div>

              <div className="space-y-1 md:col-span-2">
                <span className="text-[12px] text-[#717680] font-sans block">Hôm nay giải quyết thành công</span>
                <div className="text-[14px] text-[#101828] font-mono py-1 border-b border-[#D5D7DA] font-bold flex justify-between">
                  <span>{fmt(row.todayResolved)} tickets</span>
                  <span className="text-red-500 font-sans text-xs bg-red-50 border border-red-100 px-1 rounded">
                    Tăng trưởng so hôm qua: {row.vsYesterday}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer actions arranged right to left as per spec */}
        <div className="h-[56px] px-6 bg-[#FAFAFA] border-t border-[#E9EAEB] flex items-center justify-end gap-2 shrink-0">
          <button
            onClick={onClose}
            className="h-[32px] px-4 border border-[#D5D7DA] bg-white text-[#101828] hover:bg-gray-50 rounded-[8px] text-[13px] font-medium font-sans cursor-pointer transition-colors"
          >
            Đóng
          </button>
          
          <button className="w-[32px] h-[32px] flex items-center justify-center border border-[#D5D7DA] bg-white rounded-[8px] text-[#717680] hover:bg-gray-50 cursor-pointer" title="In báo cáo">
            <Printer size={15} />
          </button>
          
          <button
            onClick={() => {
              onOpenEdit(row);
              onClose();
            }}
            className="h-[32px] px-4 bg-[#3B52E3] hover:bg-[#2F44C5] text-white rounded-[8px] text-[13px] font-medium font-sans cursor-pointer transition-all flex items-center gap-1 shadow-sm"
          >
            <Edit2 size={13} />
            <span>Sửa</span>
          </button>
        </div>

      </div>
    </div>
  );
}

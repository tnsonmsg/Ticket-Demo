export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
}

export interface TicketStatusSummary {
  waiting: number;
  processing: number;
  resolved: number;
}

export interface DeptStatusRow {
  id: string;
  department: string;
  waitingDetail: {
    firstContact: number; // Đầu mối
    employee: number; // Nhân viên
    otherDept: number; // Bộ phận khác
    total: number; // Tổng
  };
  processing: number;
  resolved: number;
  todayResolved: number;
  vsYesterday: string; // "↑ 3435%", "↓ 20%", etc.
  isUp: boolean; // true for up green or red up depending on context, wait, in screenshot "↑ 3435%" has a red/pink background text badge
  weeklyWaitingTrend: number[]; // 7 points for Sparkline
}

export interface WeeklyServiceRate {
  week: string;
  chatbotImmediate: number;
  employeeImmediate: number;
  supportLater: number;
  immediateRate: number; // Percentage e.g. 92.00
}

export interface MonthlyServiceRate {
  month: string;
  chatbotImmediate: number;
  employeeImmediate: number;
  supportLater: number;
  immediateRate: number; // Percentage e.g. 90.1
}

export interface YearlyServiceRateComparison {
  month: string;
  volume2025: number;
  volume2026: number;
  rate2025: number;
  rate2026: number;
}

export interface ChatbotWeeklyChannel {
  week: string;
  hotline: number; // Tổng đài
  otherChannels: number; // Kênh khác
  chatRequests: number; // Tổng YCHT (Kênh Chat)
  chatbotRate: number; // % Tỷ lệ BOT hỗ trợ/ Kênh Chat
}

export interface ChatbotMonthlyChannel {
  month: string;
  hotline: number;
  otherChannels: number;
  chatRequests: number;
  chatbotRate: number;
}

export interface ChatbotSuccessByProductWeekly {
  week: string;
  tcktEnterprise: number; // TCKT Doanh nghiệp
  hcsnService: number; // Hành chính Sự nghiệp
  retailIndividual: number; // Bán lẻ & KHCN
  adminEnterprise: number; // Quản trị Doanh nghiệp
}

export interface ChatbotSuccessByProductMonthly {
  month: string;
  tcktEnterprise: number;
  hcsnService: number;
  retailIndividual: number;
  adminEnterprise: number;
}

export interface ChatbotCSATByProduct {
  product: string;
  successRate: number; // Tỷ lệ thành công
  csatRate: number; // Tỷ lệ hài lòng (CSAT)
}

export interface ProcessingBacklogTrend {
  week: string; // Tuần 20, Tuần 21...
  supportDept: number; // TT Hỗ trợ đang hỗ trợ
  ksxDept: number; // HTKT KSX đang hỗ trợ
  ksxBacklogRate: number; // Tỷ lệ KSX đang hỗ trợ (%)
}

export interface BacklogByProductBlock {
  blockName: string;
  count: number;
  percentage: number;
}

export interface BacklogByProductDetail {
  productName: string;
  count: number;
  percentage: number;
}

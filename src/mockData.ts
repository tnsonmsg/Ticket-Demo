import {
  DeptStatusRow,
  WeeklyServiceRate,
  MonthlyServiceRate,
  YearlyServiceRateComparison,
  ChatbotWeeklyChannel,
  ChatbotMonthlyChannel,
  ChatbotSuccessByProductWeekly,
  ChatbotSuccessByProductMonthly,
  ChatbotCSATByProduct,
  ProcessingBacklogTrend,
  BacklogByProductBlock,
  BacklogByProductDetail
} from './types';

export const deptStatusData: DeptStatusRow[] = [
  {
    id: 'dept-1',
    department: 'Phòng Hỗ trợ Khách hàng Hà Nội',
    waitingDetail: { firstContact: 139, employee: 377, otherDept: 690, total: 1206 },
    processing: 552,
    resolved: 31226,
    todayResolved: 707,
    vsYesterday: '↑ 3.435%',
    isUp: true,
    weeklyWaitingTrend: [1000, 1150, 1120, 1180, 1220, 1190, 1206]
  },
  {
    id: 'dept-2',
    department: 'Phòng Hỗ trợ Khách hàng TP.HCM',
    waitingDetail: { firstContact: 21, employee: 135, otherDept: 241, total: 397 },
    processing: 54,
    resolved: 17314,
    todayResolved: 225,
    vsYesterday: '↑ 7.400%',
    isUp: true,
    weeklyWaitingTrend: [350, 380, 420, 390, 385, 410, 397]
  },
  {
    id: 'dept-3',
    department: 'Phòng Kỹ thuật Support 1',
    waitingDetail: { firstContact: 91, employee: 28, otherDept: 109, total: 228 },
    processing: 72,
    resolved: 4008,
    todayResolved: 150,
    vsYesterday: '↑ 2.043%',
    isUp: true,
    weeklyWaitingTrend: [210, 240, 230, 220, 250, 235, 228]
  },
  {
    id: 'dept-4',
    department: 'Phòng Kỹ thuật Support 2',
    waitingDetail: { firstContact: 4, employee: 32, otherDept: 26, total: 62 },
    processing: 14,
    resolved: 2623,
    todayResolved: 41,
    vsYesterday: '↑ 4.000%',
    isUp: true,
    weeklyWaitingTrend: [50, 55, 58, 60, 65, 63, 62]
  },
  {
    id: 'dept-5',
    department: 'Ban Công nghệ Thông tin',
    waitingDetail: { firstContact: 0, employee: 0, otherDept: 1, total: 1 },
    processing: 0,
    resolved: 185,
    todayResolved: 1,
    vsYesterday: '↑ 100%',
    isUp: true,
    weeklyWaitingTrend: [0, 1, 0, 1, 2, 0, 1]
  },
  {
    id: 'dept-6',
    department: 'Phòng Phát triển Sản phẩm AMIS',
    waitingDetail: { firstContact: 1, employee: 50, otherDept: 219, total: 270 },
    processing: 69,
    resolved: 2881,
    todayResolved: 134,
    vsYesterday: '↑ 100%',
    isUp: true,
    weeklyWaitingTrend: [240, 260, 255, 280, 275, 268, 270]
  },
  {
    id: 'dept-7',
    department: 'Phòng Phát triển Sản phẩm SME',
    waitingDetail: { firstContact: 17, employee: 15, otherDept: 59, total: 91 },
    processing: 105,
    resolved: 2959,
    todayResolved: 62,
    vsYesterday: '↑ 1.450%',
    isUp: true,
    weeklyWaitingTrend: [80, 85, 95, 90, 88, 92, 91]
  },
  {
    id: 'dept-8',
    department: 'Phòng Kiểm thử Chất lượng',
    waitingDetail: { firstContact: 5, employee: 117, otherDept: 8, total: 130 },
    processing: 238,
    resolved: 861,
    todayResolved: 84,
    vsYesterday: '↑ 1.580%',
    isUp: true,
    weeklyWaitingTrend: [110, 125, 120, 135, 128, 132, 130]
  },
  {
    id: 'dept-9',
    department: 'Văn phòng Đại diện Đà Nẵng',
    waitingDetail: { firstContact: 0, employee: 0, otherDept: 27, total: 27 },
    processing: 0,
    resolved: 395,
    todayResolved: 10,
    vsYesterday: '↑ 100%',
    isUp: true,
    weeklyWaitingTrend: [20, 22, 25, 28, 26, 24, 27]
  },
  {
    id: 'dept-10',
    department: 'Bộ phận Điều phối Nhân sự',
    waitingDetail: { firstContact: 0, employee: 0, otherDept: 0, total: 0 },
    processing: 0,
    resolved: 0,
    todayResolved: 0,
    vsYesterday: '- 0%',
    isUp: false,
    weeklyWaitingTrend: [0, 0, 0, 0, 0, 0, 0]
  }
];

export const weekSnapshots = [
  {
    id: 'week-current',
    name: 'Tuần này',
    dateRange: '29/06 - 05/07/2026',
    isCurrent: true
  },
  {
    id: 'week-25',
    name: 'Tuần 25',
    dateRange: '22/06 - 28/06/2026',
    data: deptStatusData.map(r => ({
      ...r,
      waitingDetail: {
        firstContact: Math.floor(r.waitingDetail.firstContact * 0.9),
        employee: Math.floor(r.waitingDetail.employee * 0.92),
        otherDept: Math.floor(r.waitingDetail.otherDept * 0.88),
        total: Math.floor((r.waitingDetail.firstContact * 0.9) + (r.waitingDetail.employee * 0.92) + (r.waitingDetail.otherDept * 0.88))
      },
      processing: Math.floor(r.processing * 0.95),
      resolved: Math.floor(r.resolved * 0.92),
      todayResolved: Math.floor(r.todayResolved * 0.88)
    }))
  },
  {
    id: 'week-24',
    name: 'Tuần 24',
    dateRange: '15/06 - 21/06/2026',
    data: deptStatusData.map(r => ({
      ...r,
      waitingDetail: {
        firstContact: Math.floor(r.waitingDetail.firstContact * 0.8),
        employee: Math.floor(r.waitingDetail.employee * 0.85),
        otherDept: Math.floor(r.waitingDetail.otherDept * 0.8),
        total: Math.floor((r.waitingDetail.firstContact * 0.8) + (r.waitingDetail.employee * 0.85) + (r.waitingDetail.otherDept * 0.8))
      },
      processing: Math.floor(r.processing * 0.9),
      resolved: Math.floor(r.resolved * 0.85),
      todayResolved: Math.floor(r.todayResolved * 0.75)
    }))
  },
  {
    id: 'week-23',
    name: 'Tuần 23',
    dateRange: '08/06 - 14/06/2026',
    data: deptStatusData.map(r => ({
      ...r,
      waitingDetail: {
        firstContact: Math.floor(r.waitingDetail.firstContact * 0.75),
        employee: Math.floor(r.waitingDetail.employee * 0.78),
        otherDept: Math.floor(r.waitingDetail.otherDept * 0.72),
        total: Math.floor((r.waitingDetail.firstContact * 0.75) + (r.waitingDetail.employee * 0.78) + (r.waitingDetail.otherDept * 0.72))
      },
      processing: Math.floor(r.processing * 0.82),
      resolved: Math.floor(r.resolved * 0.78),
      todayResolved: Math.floor(r.todayResolved * 0.7)
    }))
  }
];

export const weeklyServiceRates: WeeklyServiceRate[] = [
  {
    week: 'Tuần 22/05 - 28/05',
    chatbotImmediate: 51215,
    employeeImmediate: 31604,
    supportLater: 7197,
    immediateRate: 92.00
  },
  {
    week: 'Tuần 29/05 - 04/06',
    chatbotImmediate: 51824,
    employeeImmediate: 30619,
    supportLater: 7426,
    immediateRate: 91.74
  },
  {
    week: 'Tuần 05/06 - 11/06',
    chatbotImmediate: 49336,
    employeeImmediate: 30951,
    supportLater: 4160,
    immediateRate: 95.07
  },
  {
    week: 'Tuần 12/06 - 18/06',
    chatbotImmediate: 54673,
    employeeImmediate: 31735,
    supportLater: 4078,
    immediateRate: 95.49
  },
  {
    week: 'Tuần 19/06 - 25/06',
    chatbotImmediate: 53530,
    employeeImmediate: 31165,
    supportLater: 4077,
    immediateRate: 95.41
  }
];

export const monthlyServiceRates: MonthlyServiceRate[] = [
  {
    month: 'Tháng 1',
    chatbotImmediate: 135012,
    employeeImmediate: 181628,
    supportLater: 34738,
    immediateRate: 90.1
  },
  {
    month: 'Tháng 2',
    chatbotImmediate: 103504,
    employeeImmediate: 112378,
    supportLater: 13218,
    immediateRate: 94.2
  },
  {
    month: 'Tháng 3',
    chatbotImmediate: 289925,
    employeeImmediate: 220215,
    supportLater: 45958,
    immediateRate: 91.7
  },
  {
    month: 'Tháng 4',
    chatbotImmediate: 283670,
    employeeImmediate: 173220,
    supportLater: 51717,
    immediateRate: 89.8
  },
  {
    month: 'Tháng 5',
    chatbotImmediate: 230859,
    employeeImmediate: 142142,
    supportLater: 35112,
    immediateRate: 91.4
  },
  {
    month: 'Tháng 6',
    chatbotImmediate: 195851,
    employeeImmediate: 118631,
    supportLater: 15827,
    immediateRate: 95.2
  }
];

export const yearlyComparisonData: YearlyServiceRateComparison[] = [
  { month: 'Tháng 1', volume2025: 155089, volume2026: 351378, rate2025: 82.50, rate2026: 90.11 },
  { month: 'Tháng 2', volume2025: 212710, volume2026: 229100, rate2025: 76.83, rate2026: 94.23 },
  { month: 'Tháng 3', volume2025: 287793, volume2026: 556261, rate2025: 75.27, rate2026: 91.71 },
  { month: 'Tháng 4', volume2025: 244194, volume2026: 406105, rate2025: 80.85, rate2026: 89.86 },
  { month: 'Tháng 5', volume2025: 221183, volume2026: 330816, rate2025: 79.80, rate2026: 91.85 },
  { month: 'Tháng 6', volume2025: 279028, volume2026: 344472, rate2025: 72.23, rate2026: 95.06 },
  { month: 'Tháng 7', volume2025: 344472, volume2026: 0, rate2025: 70.83, rate2026: 0 },
  { month: 'Tháng 8', volume2025: 234809, volume2026: 0, rate2025: 81.98, rate2026: 0 },
  { month: 'Tháng 9', volume2025: 236426, volume2026: 0, rate2025: 86.45, rate2026: 0 },
  { month: 'Tháng 10', volume2025: 265456, volume2026: 0, rate2025: 83.92, rate2026: 0 },
  { month: 'Tháng 11', volume2025: 214798, volume2026: 0, rate2025: 90.45, rate2026: 0 },
  { month: 'Tháng 12', volume2025: 244249, volume2026: 0, rate2025: 90.02, rate2026: 0 }
];

export const chatbotWeeklyChannels: ChatbotWeeklyChannel[] = [
  { week: 'Tuần 22/05 - 28/05', hotline: 7486, otherChannels: 5562, chatRequests: 76968, chatbotRate: 67 },
  { week: 'Tuần 29/05 - 04/06', hotline: 7942, otherChannels: 5169, chatRequests: 76758, chatbotRate: 68 },
  { week: 'Tuần 05/06 - 11/06', hotline: 7918, otherChannels: 5342, chatRequests: 71187, chatbotRate: 69 },
  { week: 'Tuần 12/06 - 18/06', hotline: 7914, otherChannels: 4621, chatRequests: 77947, chatbotRate: 70 },
  { week: 'Tuần 19/06 - 25/06', hotline: 7244, otherChannels: 4826, chatRequests: 76702, chatbotRate: 70 }
];

export const chatbotMonthlyChannels: ChatbotMonthlyChannel[] = [
  { month: 'Tháng 1', hotline: 50672, otherChannels: 27915, chatRequests: 272791, chatbotRate: 49 },
  { month: 'Tháng 2', hotline: 38312, otherChannels: 14409, chatRequests: 176379, chatbotRate: 59 },
  { month: 'Tháng 3', hotline: 56912, otherChannels: 28919, chatRequests: 470430, chatbotRate: 62 },
  { month: 'Tháng 4', hotline: 36287, otherChannels: 27156, chatRequests: 445005, chatbotRate: 64 },
  { month: 'Tháng 5', hotline: 29328, otherChannels: 22128, chatRequests: 354649, chatbotRate: 65 },
  { month: 'Tháng 6', hotline: 28988, otherChannels: 18182, chatRequests: 283646, chatbotRate: 69 }
];

export const chatbotSuccessWeekly: ChatbotSuccessByProductWeekly[] = [
  { week: 'Tuần 22/05 - 28/05', tcktEnterprise: 65.7, hcsnService: 73.9, retailIndividual: 67.1, adminEnterprise: 63.1 },
  { week: 'Tuần 29/05 - 04/06', tcktEnterprise: 66.2, hcsnService: 64.7, retailIndividual: 67.1, adminEnterprise: 64.5 },
  { week: 'Tuần 05/06 - 11/06', tcktEnterprise: 66.5, hcsnService: 79.3, retailIndividual: 66.0, adminEnterprise: 66.9 },
  { week: 'Tuần 12/06 - 18/06', tcktEnterprise: 68.3, hcsnService: 74.9, retailIndividual: 65.2, adminEnterprise: 71.3 },
  { week: 'Tuần 19/06 - 25/06', tcktEnterprise: 68.0, hcsnService: 77.8, retailIndividual: 65.5, adminEnterprise: 65.3 }
];

export const chatbotSuccessMonthly: ChatbotSuccessByProductMonthly[] = [
  { month: 'Tháng 1', tcktEnterprise: 49.23, hcsnService: 65.29, retailIndividual: 50.60, adminEnterprise: 49.23 },
  { month: 'Tháng 2', tcktEnterprise: 60.89, hcsnService: 60.89, retailIndividual: 60.89, adminEnterprise: 55.60 },
  { month: 'Tháng 3', tcktEnterprise: 66.89, hcsnService: 71.14, retailIndividual: 63.75, adminEnterprise: 59.24 },
  { month: 'Tháng 4', tcktEnterprise: 59.59, hcsnService: 61.54, retailIndividual: 66.50, adminEnterprise: 63.59 },
  { month: 'Tháng 5', tcktEnterprise: 63.76, hcsnService: 75.87, retailIndividual: 66.46, adminEnterprise: 63.76 },
  { month: 'Tháng 6', tcktEnterprise: 67.96, hcsnService: 74.68, retailIndividual: 65.47, adminEnterprise: 69.52 }
];

export const chatbotCSATByProductData: ChatbotCSATByProduct[] = [
  { product: 'TCKT Doanh nghiệp', successRate: 67.98, csatRate: 64.69 },
  { product: 'Hành chính Sự nghiệp', successRate: 77.77, csatRate: 76.74 },
  { product: 'Bán lẻ & KHCN', successRate: 65.73, csatRate: 40.74 },
  { product: 'Quản trị Doanh nghiệp', successRate: 65.31, csatRate: 47.79 },
  { product: 'Khối tư vấn & CSKH', successRate: 68.11, csatRate: 57.49 }
];

export const processingBacklogTrends: ProcessingBacklogTrend[] = [
  { week: 'Tuần 20', supportDept: 35, ksxDept: 242, ksxBacklogRate: 87.36 },
  { week: 'Tuần 21', supportDept: 57, ksxDept: 89, ksxBacklogRate: 60.96 },
  { week: 'Tuần 22', supportDept: 55, ksxDept: 68, ksxBacklogRate: 55.28 },
  { week: 'Tuần 23', supportDept: 36, ksxDept: 35, ksxBacklogRate: 49.30 },
  { week: 'Tuần 24', supportDept: 42, ksxDept: 31, ksxBacklogRate: 42.47 }
];

export const backlogByProductBlockData: BacklogByProductBlock[] = [
  { blockName: 'DN - TCKT', count: 57, percentage: 78.1 },
  { blockName: 'HCT - GPBL', count: 10, percentage: 13.7 },
  { blockName: 'HCSN - GPĐH', count: 4, percentage: 5.5 },
  { blockName: 'HCSN - TCKT', count: 2, percentage: 2.7 }
];

export const backlogByProductDetailData: BacklogByProductDetail[] = [
  { productName: 'AMIS Kế toán', count: 19, percentage: 26.0 },
  { productName: 'Demo meInvoice hóa đơn đầu ra', count: 13, percentage: 17.8 },
  { productName: 'Demo SME 2023', count: 12, percentage: 16.4 },
  { productName: 'Demo eShop v2', count: 6, percentage: 8.2 },
  { productName: 'Demo eSign', count: 5, percentage: 6.8 },
  { productName: 'Demo Cukcuk', count: 4, percentage: 5.5 },
  { productName: 'AMIS Kế toán HKD', count: 3, percentage: 4.1 },
  { productName: 'Demo meInvoice hóa đơn đầu vào', count: 3, percentage: 4.1 },
  { productName: 'Demo ASP', count: 2, percentage: 2.7 },
  { productName: 'Demo EMIS Khoản thu', count: 2, percentage: 2.7 },
  { productName: 'Demo EMIS Thiết bị', count: 2, percentage: 2.7 },
  { productName: 'Demo Panda.net 2021', count: 2, percentage: 2.7 }
];

import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Download, Table, Eye, Settings, Calendar, Filter, ChevronDown } from 'lucide-react';
import * as echarts from 'echarts';
import { 
  weeklyServiceRates, 
  monthlyServiceRates, 
  yearlyComparisonData,
  chatbotWeeklyChannels,
  chatbotMonthlyChannels,
  chatbotSuccessWeekly,
  chatbotSuccessMonthly,
  chatbotCSATByProductData,
  processingBacklogTrends,
  backlogByProductBlockData,
  backlogByProductDetailData
} from '../mockData';

// Reusable ECharts Card Component with Hover Controls
interface EChartCardProps {
  title: string;
  subtitle?: string;
  option: echarts.EChartsOption;
  height?: string;
  onTriggerAvaAnalysis?: (topic: string) => void;
}

function EChartCard({ title, subtitle, option, height = '280px', onTriggerAvaAnalysis }: EChartCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<echarts.ECharts | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [styleMode, setStyleMode] = useState<'default' | 'classic'>('default');

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize or get instance
    let chart = echarts.getInstanceByDom(containerRef.current);
    if (!chart) {
      chart = echarts.init(containerRef.current);
    }
    chartInstanceRef.current = chart;

    // Apply alternative visual tweak if styleMode changes
    let finalOption = { ...option };
    if (styleMode === 'classic') {
      if (finalOption.series && Array.isArray(finalOption.series)) {
        finalOption.series = finalOption.series.map(s => ({
          ...s,
          lineStyle: s.type === 'line' ? { ...s.lineStyle, type: 'dashed' } : undefined
        }));
      }
    }

    // Force Inter 13px styling on all chart elements to ensure sharp, readable text
    const formatOptionWithInter13 = (opt: any) => {
      const formatted = { ...opt };
      
      formatted.textStyle = {
        ...(formatted.textStyle || {}),
        fontFamily: 'Inter',
        fontSize: 13,
        color: '#344054'
      };

      if (formatted.legend) {
        const processLegend = (lg: any) => ({
          ...lg,
          textStyle: {
            ...(lg.textStyle || {}),
            fontFamily: 'Inter',
            fontSize: 13,
            color: '#344054'
          }
        });
        if (Array.isArray(formatted.legend)) {
          formatted.legend = formatted.legend.map(processLegend);
        } else {
          formatted.legend = processLegend(formatted.legend);
        }
      }

      if (formatted.xAxis) {
        const processXAxis = (xa: any) => ({
          ...xa,
          axisLabel: {
            ...(xa.axisLabel || {}),
            fontFamily: 'Inter',
            fontSize: 13,
            color: '#344054'
          },
          nameTextStyle: {
            ...(xa.nameTextStyle || {}),
            fontFamily: 'Inter',
            fontSize: 13,
            color: '#344054'
          }
        });
        if (Array.isArray(formatted.xAxis)) {
          formatted.xAxis = formatted.xAxis.map(processXAxis);
        } else {
          formatted.xAxis = processXAxis(formatted.xAxis);
        }
      }

      if (formatted.yAxis) {
        const processYAxis = (ya: any) => ({
          ...ya,
          axisLabel: {
            ...(ya.axisLabel || {}),
            fontFamily: 'Inter',
            fontSize: 13,
            color: '#344054'
          },
          nameTextStyle: {
            ...(ya.nameTextStyle || {}),
            fontFamily: 'Inter',
            fontSize: 13,
            color: '#344054'
          }
        });
        if (Array.isArray(formatted.yAxis)) {
          formatted.yAxis = formatted.yAxis.map(processYAxis);
        } else {
          formatted.yAxis = processYAxis(formatted.yAxis);
        }
      }

      if (formatted.tooltip) {
        const processTooltip = (tt: any) => ({
          ...tt,
          textStyle: {
            ...(tt.textStyle || {}),
            fontFamily: 'Inter',
            fontSize: 13
          }
        });
        if (Array.isArray(formatted.tooltip)) {
          formatted.tooltip = formatted.tooltip.map(processTooltip);
        } else {
          formatted.tooltip = processTooltip(formatted.tooltip);
        }
      }

      if (formatted.series && Array.isArray(formatted.series)) {
        formatted.series = formatted.series.map((s: any) => {
          const newS = { ...s };
          if (newS.label) {
            newS.label = {
              ...newS.label,
              fontFamily: 'Inter',
              fontSize: 13
            };
          }
          if (newS.emphasis && newS.emphasis.label) {
            newS.emphasis.label = {
              ...newS.emphasis.label,
              fontFamily: 'Inter',
              fontSize: 13
            };
          }
          return newS;
        });
      }

      return formatted;
    };

    finalOption = formatOptionWithInter13(finalOption);

    chart.setOption(finalOption, true);

    const handleResize = () => chart?.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart?.dispose();
    };
  }, [option, styleMode]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      chartInstanceRef.current?.setOption(option, true);
    }, 600);
  };

  return (
    <div className="rounded-[12px] border-2 border-white bg-[rgba(255,255,255,0.80)] shadow-[0_4px_16px_0_rgba(0,0,0,0.04)] p-5 backdrop-blur-sm relative group transition-all duration-300 hover:shadow-md flex flex-col justify-between">
      {/* Header with hidden-by-default buttons */}
      <div className="flex justify-between items-start mb-2">
        <div>
          <h4 className="font-semibold text-[13px] text-[#101828] uppercase tracking-wide font-sans">
            {title}
          </h4>
          {subtitle && (
            <p className="text-[11px] text-[#717680] font-sans mt-0.5">
              {subtitle}
            </p>
          )}
          {onTriggerAvaAnalysis && (
            <button
              onClick={() => onTriggerAvaAnalysis(title)}
              className="mt-2 h-[24px] px-2.5 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-600 hover:to-indigo-600 border border-blue-200 hover:border-transparent text-[#2563EB] hover:text-white rounded-[6px] text-[10px] font-bold font-sans flex items-center gap-1.5 shadow-2xs hover:shadow-xs hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              {/* Custom SVG Bear Robot Mini Head */}
              <svg viewBox="0 0 100 100" className="w-[12px] h-[12px]">
                <circle cx="28" cy="30" r="14" fill="currentColor" />
                <circle cx="72" cy="30" r="14" fill="currentColor" />
                <rect x="20" y="28" width="60" height="50" rx="22" fill="#FFFFFF" />
                <circle cx="36" cy="52" r="6" fill="currentColor" />
                <circle cx="64" cy="52" r="6" fill="currentColor" />
              </svg>
              <span>Phân tích với Agent Ticket</span>
            </button>
          )}
        </div>

        {/* Hover action group */}
        <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleRefresh}
            className={`w-7 h-7 flex items-center justify-center border border-[#D5D7DA] bg-white text-[#717680] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-colors rounded-[6px] cursor-pointer ${
              isRefreshing ? 'animate-spin text-[#3B52E3]' : ''
            }`}
            title="Tải lại dữ liệu"
          >
            <RefreshCw size={11} />
          </button>
          <button
            onClick={() => setShowConfig(!showConfig)}
            className="w-7 h-7 flex items-center justify-center border border-[#D5D7DA] bg-white text-[#717680] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-colors rounded-[6px] cursor-pointer"
            title="Cấu hình tham số"
          >
            <Settings size={11} />
          </button>
        </div>
      </div>

      {/* Config Panel */}
      {showConfig && (
        <div className="mb-3 p-2.5 bg-[#FAFAFA] border border-[#E9EAEB] rounded-[8px] text-[11px] space-y-1.5 animate-fade-in">
          <p className="font-semibold text-gray-700">Tùy chỉnh kiểu hiển thị:</p>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="radio"
                name={`chartStyle-${title}`}
                checked={styleMode === 'default'}
                onChange={() => setStyleMode('default')}
                className="text-[#3B52E3] focus:ring-[#3B52E3]"
              />
              <span>Mặc định</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="radio"
                name={`chartStyle-${title}`}
                checked={styleMode === 'classic'}
                onChange={() => setStyleMode('classic')}
                className="text-[#3B52E3] focus:ring-[#3B52E3]"
              />
              <span>Đường đứt nét</span>
            </label>
          </div>
        </div>
      )}

      {/* Canvas */}
      <div ref={containerRef} style={{ height }} className="w-full mt-1" />
    </div>
  );
}

export default function WeeklyBriefingTab({ onTriggerAvaAnalysis }: { onTriggerAvaAnalysis?: (topic: string) => void }) {
  const [selectedTab, setSelectedTab] = useState<'service' | 'chatbot' | 'backlog'>('service');
  const [viewMode, setViewMode] = useState<'chart' | 'table'>('chart');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Week Snapshots State
  const [briefingSnapshots, setBriefingSnapshots] = useState([
    {
      id: 'week-current',
      name: 'Tuần này',
      dateRange: '29/06 - 05/07/2026',
      isCurrent: true,
      weeklyServiceRates: [
        ...weeklyServiceRates,
        {
          week: 'Tuần 29/06 - 05/07',
          chatbotImmediate: 55420,
          employeeImmediate: 32150,
          supportLater: 3820,
          immediateRate: 95.81
        }
      ],
      chatbotWeeklyChannels: [
        ...chatbotWeeklyChannels,
        { week: 'Tuần 29/06 - 05/07', hotline: 7120, otherChannels: 4510, chatRequests: 78240, chatbotRate: 72 }
      ],
      chatbotSuccessWeekly: [
        ...chatbotSuccessWeekly,
        { week: 'Tuần 29/06 - 05/07', tcktEnterprise: 69.2, hcsnService: 78.5, retailIndividual: 66.8, adminEnterprise: 67.4 }
      ],
      processingBacklogTrends: [
        ...processingBacklogTrends,
        { week: 'Tuần 25', supportDept: 38, ksxDept: 28, ksxBacklogRate: 40.21 }
      ],
      backlogByProductBlockData: backlogByProductBlockData,
      backlogByProductDetailData: backlogByProductDetailData,
      backlogCount: 73
    },
    {
      id: 'week-26',
      name: 'Tuần 26',
      dateRange: 'từ 22/06 đến 28/06/2026',
      weeklyServiceRates: weeklyServiceRates,
      chatbotWeeklyChannels: chatbotWeeklyChannels,
      chatbotSuccessWeekly: chatbotSuccessWeekly,
      processingBacklogTrends: processingBacklogTrends,
      backlogByProductBlockData: backlogByProductBlockData.map(b => ({ ...b, count: Math.floor(b.count * 1.1) })),
      backlogByProductDetailData: backlogByProductDetailData.map(b => ({ ...b, count: Math.floor(b.count * 1.1) })),
      backlogCount: 81
    },
    {
      id: 'week-25',
      name: 'Tuần 25',
      dateRange: 'từ 15/06 đến 21/06/2026',
      weeklyServiceRates: weeklyServiceRates.slice(0, 4),
      chatbotWeeklyChannels: chatbotWeeklyChannels.slice(0, 4),
      chatbotSuccessWeekly: chatbotSuccessWeekly.slice(0, 4),
      processingBacklogTrends: processingBacklogTrends.slice(0, 4),
      backlogByProductBlockData: backlogByProductBlockData.map(b => ({ ...b, count: Math.round(b.count * 1.25) })),
      backlogByProductDetailData: backlogByProductDetailData.map(b => ({ ...b, count: Math.round(b.count * 1.25) })),
      backlogCount: 92
    },
    {
      id: 'week-24',
      name: 'Tuần 24',
      dateRange: 'từ 08/06 đến 14/06/2026',
      weeklyServiceRates: weeklyServiceRates.slice(0, 3),
      chatbotWeeklyChannels: chatbotWeeklyChannels.slice(0, 3),
      chatbotSuccessWeekly: chatbotSuccessWeekly.slice(0, 3),
      processingBacklogTrends: processingBacklogTrends.slice(0, 3),
      backlogByProductBlockData: backlogByProductBlockData.map(b => ({ ...b, count: Math.round(b.count * 1.5) })),
      backlogByProductDetailData: backlogByProductDetailData.map(b => ({ ...b, count: Math.round(b.count * 1.5) })),
      backlogCount: 110
    },
    {
      id: 'week-23',
      name: 'Tuần 23',
      dateRange: 'từ 01/06 đến 07/06/2026',
      weeklyServiceRates: weeklyServiceRates.slice(0, 2),
      chatbotWeeklyChannels: chatbotWeeklyChannels.slice(0, 2),
      chatbotSuccessWeekly: chatbotSuccessWeekly.slice(0, 2),
      processingBacklogTrends: processingBacklogTrends.slice(0, 2),
      backlogByProductBlockData: backlogByProductBlockData.map(b => ({ ...b, count: Math.round(b.count * 1.8) })),
      backlogByProductDetailData: backlogByProductDetailData.map(b => ({ ...b, count: Math.round(b.count * 1.8) })),
      backlogCount: 132
    }
  ]);

  const [selectedBriefingWeekId, setSelectedBriefingWeekId] = useState('week-current');

  const activeSnapshot = briefingSnapshots.find(s => s.id === selectedBriefingWeekId) || briefingSnapshots[0];

  const activeWeeklyServiceRates = activeSnapshot.weeklyServiceRates;
  const activeChatbotWeeklyChannels = activeSnapshot.chatbotWeeklyChannels;
  const activeChatbotSuccessWeekly = activeSnapshot.chatbotSuccessWeekly;
  const activeProcessingBacklogTrends = activeSnapshot.processingBacklogTrends;
  const activeBacklogByProductBlockData = activeSnapshot.backlogByProductBlockData;
  const activeBacklogByProductDetailData = activeSnapshot.backlogByProductDetailData;

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  };

  const fmt = (num: number) => num.toLocaleString('vi-VN');

  // --- CHART OPTIONS CONSTRUCTIONS ---

  // Service Performance Option (Week)
  const serviceWeeklyOption: echarts.EChartsOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: {
      data: ['Chatbot hỗ trợ ngay', 'Nhân viên hỗ trợ ngay', 'Hỗ trợ sau', 'Tỷ lệ phục vụ ngay'],
      bottom: 0,
      textStyle: { color: '#717680', fontFamily: 'Inter', fontSize: 10 }
    },
    grid: { top: '15%', left: '3%', right: '3%', bottom: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: activeWeeklyServiceRates.map(d => d.week),
      axisLine: { lineStyle: { color: '#D5D7DA' } },
      axisLabel: { color: '#717680', fontSize: 10 }
    },
    yAxis: [
      {
        type: 'value',
        name: 'Sản lượng',
        nameTextStyle: { color: '#717680' },
        axisLabel: { color: '#717680', formatter: (v: number) => fmt(v) },
        splitLine: { lineStyle: { color: '#E9EAEB' } }
      },
      {
        type: 'value',
        name: 'Tỉ lệ (%)',
        min: 50,
        max: 100,
        axisLabel: { color: '#717680', formatter: '{value}%' },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: 'Chatbot hỗ trợ ngay',
        type: 'bar',
        stack: 'service',
        data: activeWeeklyServiceRates.map(d => d.chatbotImmediate),
        itemStyle: { color: '#3B52E3' }
      },
      {
        name: 'Nhân viên hỗ trợ ngay',
        type: 'bar',
        stack: 'service',
        data: activeWeeklyServiceRates.map(d => d.employeeImmediate),
        itemStyle: { color: '#3B82F6' }
      },
      {
        name: 'Hỗ trợ sau',
        type: 'bar',
        stack: 'service',
        data: activeWeeklyServiceRates.map(d => d.supportLater),
        itemStyle: { color: '#F97316', borderRadius: [4, 4, 0, 0] }
      },
      {
        name: 'Tỷ lệ phục vụ ngay',
        type: 'line',
        yAxisIndex: 1,
        data: activeWeeklyServiceRates.map(d => d.immediateRate),
        itemStyle: { color: '#EF5656' },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 8
      }
    ]
  };

  // Service Performance Option (Month)
  const serviceMonthlyOption: echarts.EChartsOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: {
      data: ['Chatbot hỗ trợ ngay', 'Nhân viên hỗ trợ ngay', 'Hỗ trợ sau', 'Tỷ lệ phục vụ ngay'],
      bottom: 0,
      textStyle: { color: '#717680', fontFamily: 'Inter', fontSize: 10 }
    },
    grid: { top: '15%', left: '3%', right: '3%', bottom: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: monthlyServiceRates.map(d => d.month),
      axisLine: { lineStyle: { color: '#D5D7DA' } },
      axisLabel: { color: '#717680', fontSize: 10 }
    },
    yAxis: [
      {
        type: 'value',
        axisLabel: { color: '#717680', formatter: (v: number) => fmt(v) },
        splitLine: { lineStyle: { color: '#E9EAEB' } }
      },
      {
        type: 'value',
        min: 50,
        max: 100,
        axisLabel: { color: '#717680', formatter: '{value}%' },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: 'Chatbot hỗ trợ ngay',
        type: 'bar',
        stack: 'service',
        data: monthlyServiceRates.map(d => d.chatbotImmediate),
        itemStyle: { color: '#3B52E3' }
      },
      {
        name: 'Nhân viên hỗ trợ ngay',
        type: 'bar',
        stack: 'service',
        data: monthlyServiceRates.map(d => d.employeeImmediate),
        itemStyle: { color: '#3B82F6' }
      },
      {
        name: 'Hỗ trợ sau',
        type: 'bar',
        stack: 'service',
        data: monthlyServiceRates.map(d => d.supportLater),
        itemStyle: { color: '#F97316', borderRadius: [4, 4, 0, 0] }
      },
      {
        name: 'Tỷ lệ phục vụ ngay',
        type: 'line',
        yAxisIndex: 1,
        data: monthlyServiceRates.map(d => d.immediateRate),
        itemStyle: { color: '#EF5656' },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 8
      }
    ]
  };

  // Yearly Comparison Option
  const serviceYearlyOption: echarts.EChartsOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: {
      data: ['YCHT 2025', 'YCHT 2026', 'Tỷ lệ ngay 2025', 'Tỷ lệ ngay 2026'],
      bottom: 0,
      textStyle: { color: '#717680', fontSize: 10 }
    },
    grid: { top: '15%', left: '3%', right: '3%', bottom: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: yearlyComparisonData.map(d => d.month),
      axisLine: { lineStyle: { color: '#D5D7DA' } },
      axisLabel: { color: '#717680', fontSize: 10 }
    },
    yAxis: [
      {
        type: 'value',
        axisLabel: { color: '#717680', formatter: (v: number) => fmt(v) },
        splitLine: { lineStyle: { color: '#E9EAEB' } }
      },
      {
        type: 'value',
        min: 0,
        max: 100,
        axisLabel: { color: '#717680', formatter: '{value}%' },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: 'YCHT 2025',
        type: 'bar',
        data: yearlyComparisonData.map(d => d.volume2025),
        itemStyle: { color: '#93C5FD', borderRadius: [4, 4, 0, 0] }
      },
      {
        name: 'YCHT 2026',
        type: 'bar',
        data: yearlyComparisonData.map(d => d.volume2026 || null),
        itemStyle: { color: '#3B82F6', borderRadius: [4, 4, 0, 0] }
      },
      {
        name: 'Tỷ lệ ngay 2025',
        type: 'line',
        yAxisIndex: 1,
        data: yearlyComparisonData.map(d => d.rate2025),
        itemStyle: { color: '#EF5656' },
        lineStyle: { width: 2, type: 'dashed' },
        symbol: 'circle',
        symbolSize: 6
      },
      {
        name: 'Tỷ lệ ngay 2026',
        type: 'line',
        yAxisIndex: 1,
        data: yearlyComparisonData.map(d => d.rate2026 || null),
        itemStyle: { color: '#3B52E3' },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 8
      }
    ]
  };

  // Chatbot Support channels option (Week)
  const chatbotWeeklyChannelsOption: echarts.EChartsOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: {
      data: ['Tổng đài', 'Kênh khác', 'Kênh Chat', 'Tỷ lệ BOT hỗ trợ/Kênh Chat'],
      bottom: 0,
      textStyle: { color: '#717680', fontSize: 10 }
    },
    grid: { top: '15%', left: '3%', right: '3%', bottom: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: activeChatbotWeeklyChannels.map(d => d.week),
      axisLabel: { color: '#717680', fontSize: 10 }
    },
    yAxis: [
      {
        type: 'value',
        axisLabel: { color: '#717680', formatter: (v: number) => fmt(v) },
        splitLine: { lineStyle: { color: '#E9EAEB' } }
      },
      {
        type: 'value',
        min: 0,
        max: 100,
        axisLabel: { color: '#717680', formatter: '{value}%' },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: 'Tổng đài',
        type: 'bar',
        stack: 'bot',
        data: activeChatbotWeeklyChannels.map(d => d.hotline),
        itemStyle: { color: '#8B5CF6' }
      },
      {
        name: 'Kênh khác',
        type: 'bar',
        stack: 'bot',
        data: activeChatbotWeeklyChannels.map(d => d.otherChannels),
        itemStyle: { color: '#FBBF24' }
      },
      {
        name: 'Kênh Chat',
        type: 'bar',
        stack: 'bot',
        data: activeChatbotWeeklyChannels.map(d => d.chatRequests),
        itemStyle: { color: '#3B82F6', borderRadius: [4, 4, 0, 0] }
      },
      {
        name: 'Tỷ lệ BOT hỗ trợ/Kênh Chat',
        type: 'line',
        yAxisIndex: 1,
        data: activeChatbotWeeklyChannels.map(d => d.chatbotRate),
        itemStyle: { color: '#3B52E3' },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 8
      }
    ]
  };

  // Chatbot Support channels option (Month)
  const chatbotMonthlyChannelsOption: echarts.EChartsOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: {
      data: ['Tổng đài', 'Kênh khác', 'Kênh Chat', 'Tỷ lệ BOT hỗ trợ/Kênh Chat'],
      bottom: 0,
      textStyle: { color: '#717680', fontSize: 10 }
    },
    grid: { top: '15%', left: '3%', right: '3%', bottom: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: chatbotMonthlyChannels.map(d => d.month),
      axisLabel: { color: '#717680', fontSize: 10 }
    },
    yAxis: [
      {
        type: 'value',
        axisLabel: { color: '#717680', formatter: (v: number) => fmt(v) },
        splitLine: { lineStyle: { color: '#E9EAEB' } }
      },
      {
        type: 'value',
        min: 0,
        max: 100,
        axisLabel: { color: '#717680', formatter: '{value}%' },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: 'Tổng đài',
        type: 'bar',
        stack: 'bot',
        data: chatbotMonthlyChannels.map(d => d.hotline),
        itemStyle: { color: '#8B5CF6' }
      },
      {
        name: 'Kênh khác',
        type: 'bar',
        stack: 'bot',
        data: chatbotMonthlyChannels.map(d => d.otherChannels),
        itemStyle: { color: '#FBBF24' }
      },
      {
        name: 'Kênh Chat',
        type: 'bar',
        stack: 'bot',
        data: chatbotMonthlyChannels.map(d => d.chatRequests),
        itemStyle: { color: '#3B82F6', borderRadius: [4, 4, 0, 0] }
      },
      {
        name: 'Tỷ lệ BOT hỗ trợ/Kênh Chat',
        type: 'line',
        yAxisIndex: 1,
        data: chatbotMonthlyChannels.map(d => d.chatbotRate),
        itemStyle: { color: '#3B52E3' },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 8
      }
    ]
  };

  // Chatbot Success Rate by Product (Week)
  const chatbotSuccessWeeklyOption: echarts.EChartsOption = {
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['TCKT Doanh nghiệp', 'Hành chính Sự nghiệp', 'Bán lẻ & KHCN', 'Quản trị Doanh nghiệp'],
      bottom: 0,
      textStyle: { color: '#717680', fontSize: 10 }
    },
    grid: { top: '15%', left: '3%', right: '3%', bottom: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: activeChatbotSuccessWeekly.map(d => d.week),
      axisLabel: { color: '#717680', fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      min: 40,
      max: 100,
      axisLabel: { color: '#717680', formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#E9EAEB' } }
    },
    series: [
      { name: 'TCKT Doanh nghiệp', type: 'line', data: activeChatbotSuccessWeekly.map(d => d.tcktEnterprise), itemStyle: { color: '#3B82F6' }, lineStyle: { width: 2.5 } },
      { name: 'Hành chính Sự nghiệp', type: 'line', data: activeChatbotSuccessWeekly.map(d => d.hcsnService), itemStyle: { color: '#EF5656' }, lineStyle: { width: 2.5 } },
      { name: 'Bán lẻ & KHCN', type: 'line', data: activeChatbotSuccessWeekly.map(d => d.retailIndividual), itemStyle: { color: '#FBBF24' }, lineStyle: { width: 2.5 } },
      { name: 'Quản trị Doanh nghiệp', type: 'line', data: activeChatbotSuccessWeekly.map(d => d.adminEnterprise), itemStyle: { color: '#3B52E3' }, lineStyle: { width: 2.5 } }
    ]
  };

  // Chatbot Success Rate by Product (Month)
  const chatbotSuccessMonthlyOption: echarts.EChartsOption = {
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['TCKT Doanh nghiệp', 'Hành chính Sự nghiệp', 'Bán lẻ & KHCN', 'Quản trị Doanh nghiệp'],
      bottom: 0,
      textStyle: { color: '#717680', fontSize: 10 }
    },
    grid: { top: '15%', left: '3%', right: '3%', bottom: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: chatbotSuccessMonthly.map(d => d.month),
      axisLabel: { color: '#717680', fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      min: 40,
      max: 100,
      axisLabel: { color: '#717680', formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#E9EAEB' } }
    },
    series: [
      { name: 'TCKT Doanh nghiệp', type: 'line', data: chatbotSuccessMonthly.map(d => d.tcktEnterprise), itemStyle: { color: '#3B82F6' }, lineStyle: { width: 2.5 } },
      { name: 'Hành chính Sự nghiệp', type: 'line', data: chatbotSuccessMonthly.map(d => d.hcsnService), itemStyle: { color: '#EF5656' }, lineStyle: { width: 2.5 } },
      { name: 'Bán lẻ & KHCN', type: 'line', data: chatbotSuccessMonthly.map(d => d.retailIndividual), itemStyle: { color: '#FBBF24' }, lineStyle: { width: 2.5 } },
      { name: 'Quản trị Doanh nghiệp', type: 'line', data: chatbotSuccessMonthly.map(d => d.adminEnterprise), itemStyle: { color: '#3B52E3' }, lineStyle: { width: 2.5 } }
    ]
  };

  // Chatbot Success & CSAT Comparison
  const chatbotCSATOption: echarts.EChartsOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: {
      data: ['Tỷ lệ thành công', 'Tỷ lệ hài lòng (CSAT)'],
      bottom: 0,
      textStyle: { color: '#717680', fontSize: 10 }
    },
    grid: { top: '15%', left: '3%', right: '3%', bottom: '22%', containLabel: true },
    xAxis: {
      type: 'category',
      data: chatbotCSATByProductData.map(d => d.product),
      axisLabel: { color: '#717680', fontSize: 9, interval: 0, rotate: 15 }
    },
    yAxis: {
      type: 'value',
      max: 100,
      axisLabel: { color: '#717680', formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#E9EAEB' } }
    },
    series: [
      {
        name: 'Tỷ lệ thành công',
        type: 'bar',
        data: chatbotCSATByProductData.map(d => d.successRate),
        itemStyle: { color: '#3B52E3', borderRadius: [4, 4, 0, 0] }
      },
      {
        name: 'Tỷ lệ hài lòng (CSAT)',
        type: 'bar',
        data: chatbotCSATByProductData.map(d => d.csatRate),
        itemStyle: { color: '#FBBF24', borderRadius: [4, 4, 0, 0] }
      }
    ]
  };

  // Backlog Situation (Week Trends)
  const backlogTrendsOption: echarts.EChartsOption = {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: {
      data: ['TT Hỗ trợ đang hỗ trợ', 'HTKT KSX đang hỗ trợ', 'Tỷ lệ KSX hỗ trợ (%)'],
      bottom: 0,
      textStyle: { color: '#717680', fontSize: 10 }
    },
    grid: { top: '15%', left: '3%', right: '3%', bottom: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: activeProcessingBacklogTrends.map(d => d.week),
      axisLabel: { color: '#717680', fontSize: 10 }
    },
    yAxis: [
      {
        type: 'value',
        axisLabel: { color: '#717680', formatter: (v: number) => fmt(v) },
        splitLine: { lineStyle: { color: '#E9EAEB' } }
      },
      {
        type: 'value',
        min: 0,
        max: 100,
        axisLabel: { color: '#717680', formatter: '{value}%' },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: 'TT Hỗ trợ đang hỗ trợ',
        type: 'bar',
        stack: 'backlog',
        data: activeProcessingBacklogTrends.map(d => d.supportDept),
        itemStyle: { color: '#3B82F6' }
      },
      {
        name: 'HTKT KSX đang hỗ trợ',
        type: 'bar',
        stack: 'backlog',
        data: activeProcessingBacklogTrends.map(d => d.ksxDept),
        itemStyle: { color: '#F97316', borderRadius: [4, 4, 0, 0] }
      },
      {
        name: 'Tỷ lệ KSX hỗ trợ (%)',
        type: 'line',
        yAxisIndex: 1,
        data: activeProcessingBacklogTrends.map(d => d.ksxBacklogRate),
        itemStyle: { color: '#8B5CF6' },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 8
      }
    ]
  };

  // Backlog by Block (Donut chart - 4 items)
  const backlogByBlockOption: echarts.EChartsOption = {
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center',
      textStyle: { color: '#717680', fontSize: 11 }
    },
    series: [
      {
        name: 'Tồn theo khối',
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 2 },
        label: { show: false, position: 'center' },
        emphasis: {
          label: { show: true, fontSize: '13', fontWeight: 'bold', formatter: '{d}%' }
        },
        data: activeBacklogByProductBlockData.map(d => ({
          name: d.blockName,
          value: d.count
        })),
        color: ['#EC4899', '#06B6D4', '#FBBF24', '#3B82F6']
      }
    ]
  };

  // Backlog by detailed product (Donut with max 6 slices)
  const sortedDetails = [...activeBacklogByProductDetailData].sort((a, b) => b.count - a.count);
  const top5 = sortedDetails.slice(0, 5);
  const remainder = sortedDetails.slice(5);
  const remainderCount = remainder.reduce((sum, d) => sum + d.count, 0);

  const finalDetailData = [
    ...top5.map(d => ({ name: d.productName, value: d.count })),
    ...(remainderCount > 0 ? [{ name: 'Sản phẩm khác', value: remainderCount }] : [])
  ];

  const backlogByDetailOption: echarts.EChartsOption = {
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: {
      orient: 'vertical',
      right: '2%',
      top: 'center',
      textStyle: { color: '#717680', fontSize: 10 },
      width: '45%'
    },
    series: [
      {
        name: 'Tồn theo sản phẩm',
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['28%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 2 },
        label: { show: false, position: 'center' },
        emphasis: {
          label: { show: true, fontSize: '12', fontWeight: 'bold', formatter: '{d}%' }
        },
        data: finalDetailData,
        color: ['#3B82F6', '#EC4899', '#10B981', '#8B5CF6', '#06B6D4', '#FBBF24']
      }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Toast Alert notification */}
      {toastMsg && (
        <div className="fixed top-16 right-6 z-50 bg-[#101828] text-white text-[13px] px-4 py-2.5 rounded-[8px] shadow-lg flex items-center gap-2 border border-gray-800 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-[#3B52E3] animate-ping" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header and Filter Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/40 border border-white/60 p-4 rounded-xl shadow-sm backdrop-blur-sm">
        <div>
          <h2 className="text-xl font-semibold text-[#101828] font-sans flex items-center gap-2">
            Báo cáo Giao ban Tuần
          </h2>
          <p className="text-[13px] text-[#717680] font-sans mt-0.5">
            Dữ liệu tổng hợp tình hình hoạt động hỗ trợ khách hàng định kỳ tuần
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Week Selector */}
          <div className="relative">
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#3B52E3]">
              <Calendar size={14} />
            </span>
            <select
              value={selectedBriefingWeekId}
              onChange={(e) => {
                setSelectedBriefingWeekId(e.target.value);
                const name = briefingSnapshots.find(w => w.id === e.target.value)?.name || '';
                triggerToast(`Đang hiển thị dữ liệu ${name}...`);
              }}
              className="appearance-none h-[32px] pl-8 pr-8 bg-white border border-[#D5D7DA] rounded-[8px] text-[13px] text-[#101828] font-sans font-semibold focus:outline-none focus:border-[#3B52E3] cursor-pointer shadow-sm hover:border-gray-400 transition-colors"
            >
              {briefingSnapshots.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} {w.isCurrent ? '(Hiện tại)' : `(${w.dateRange})`}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#717680] pointer-events-none" />
          </div>

          {/* View Mode Toggle Segment */}
          <div className="flex bg-[#E9EAEB] p-0.5 rounded-[8px] border border-[#D5D7DA]">
            <button
              onClick={() => setViewMode('chart')}
              className={`h-[28px] px-3 rounded-[6px] text-[13px] font-sans font-semibold transition-all cursor-pointer ${
                viewMode === 'chart' 
                  ? 'bg-white text-[#3B52E3] shadow-[0_1px_4px_0_rgba(0,0,0,0.1)]' 
                  : 'text-[#717680] hover:text-[#101828]'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Eye size={13} />
                Xem Biểu đồ
              </span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`h-[28px] px-3 rounded-[6px] text-[13px] font-sans font-semibold transition-all cursor-pointer ${
                viewMode === 'table' 
                  ? 'bg-white text-[#3B52E3] shadow-[0_1px_4px_0_rgba(0,0,0,0.1)]' 
                  : 'text-[#717680] hover:text-[#101828]'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Table size={13} />
                Bảng dữ liệu
              </span>
            </button>
          </div>

          <button
            onClick={() => triggerToast('Đang đồng bộ dữ liệu giao ban mới nhất...')}
            className="h-[32px] w-[32px] bg-white border border-[#D5D7DA] text-[#717680] hover:bg-[#EEF2FF] hover:text-[#3B52E3] transition-colors rounded-[8px] flex items-center justify-center cursor-pointer shadow-sm"
            title="Làm mới báo cáo"
          >
            <RefreshCw size={14} />
          </button>

          <button
            onClick={() => triggerToast('Đang tạo báo cáo PDF và xuất dữ liệu excel...')}
            className="h-[32px] px-3 bg-[#3B52E3] hover:bg-[#2F44C5] text-white rounded-[8px] text-[13px] font-sans font-medium flex items-center gap-1.5 cursor-pointer transition-all shadow-sm"
          >
            <Download size={14} />
            <span>Xuất báo cáo</span>
          </button>
        </div>
      </div>

      {selectedBriefingWeekId !== 'week-current' && (
        <div className="bg-[#FFFAEB] border border-[#FEDF89] text-[#B54708] px-4 py-3 rounded-lg text-[13px] font-sans flex items-center gap-3 shadow-xs animate-fade-in">
          <span className="flex-shrink-0 w-2 h-2 rounded-full bg-[#D46B08] animate-pulse" />
          <div className="flex-1">
            Bạn đang xem <strong>Bản chụp dữ liệu báo cáo giao ban tuần ({activeSnapshot.name})</strong> được hệ thống tự động lưu trữ. Để xem và cập nhật dữ liệu trực tuyến mới nhất, vui lòng chuyển về <strong>Tuần này</strong>.
          </div>
        </div>
      )}

      {/* Sub tabs switcher */}
      <div className="border-b border-[#D5D7DA] flex gap-8">
        {(['service', 'chatbot', 'backlog'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`pb-3 text-[14px] font-sans font-semibold relative transition-all cursor-pointer ${
              selectedTab === tab 
                ? 'text-[#3B52E3]' 
                : 'text-[#717680] hover:text-[#101828]'
            }`}
          >
            {tab === 'service' && 'Hiệu suất Phục vụ'}
            {tab === 'chatbot' && 'Hiệu quả Chatbot'}
            {tab === 'backlog' && 'Tình hình Tồn đọng'}
            {selectedTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#3B52E3] rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* VIEW MODES RENDERING */}
      {viewMode === 'chart' ? (
        <div className="animate-fade-in">
          {/* SERVICE TAB */}
          {selectedTab === 'service' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <EChartCard 
                  title="TỶ LỆ PHỤC VỤ KHÁCH HÀNG THEO TUẦN" 
                  subtitle="Tình hình chatbot vs nhân viên hỗ trợ và tỷ lệ giải quyết ngay theo tuần"
                  option={serviceWeeklyOption} 
                  onTriggerAvaAnalysis={onTriggerAvaAnalysis}
                />
                <EChartCard 
                  title="TỶ LỆ PHỤC VỤ KHÁCH HÀNG THEO THÁNG" 
                  subtitle="Tình hình hỗ trợ và tỷ lệ xử lý ngay theo tháng"
                  option={serviceMonthlyOption} 
                  onTriggerAvaAnalysis={onTriggerAvaAnalysis}
                />
              </div>
              <EChartCard 
                title="BÁO CÁO SO SÁNH TỶ LỆ PHỤC VỤ NGAY NĂM 2025 VÀ 2026" 
                subtitle="Đánh giá tăng trưởng sản lượng yêu cầu hỗ trợ (YCHT) và tỉ lệ phục vụ ngay cùng kỳ"
                option={serviceYearlyOption}
                height="340px"
                onTriggerAvaAnalysis={onTriggerAvaAnalysis}
              />
            </div>
          )}

          {/* CHATBOT TAB */}
          {selectedTab === 'chatbot' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <EChartCard 
                  title="TỶ LỆ CHATBOT HỖ TRỢ THEO TUẦN & KÊNH HỖ TRỢ" 
                  subtitle="Sản lượng yêu cầu các kênh và hiệu quả chatbot hỗ trợ hàng tuần"
                  option={chatbotWeeklyChannelsOption} 
                  onTriggerAvaAnalysis={onTriggerAvaAnalysis}
                />
                <EChartCard 
                  title="TỶ LỆ CHATBOT HỖ TRỢ THEO THÁNG & KÊNH HỖ TRỢ" 
                  subtitle="Thống kê tỷ lệ hỗ trợ chatbot định kỳ theo tháng"
                  option={chatbotMonthlyChannelsOption} 
                  onTriggerAvaAnalysis={onTriggerAvaAnalysis}
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <EChartCard 
                  title="TỶ LỆ CHATBOT HỖ TRỢ THÀNH CÔNG THEO SẢN PHẨM (TUẦN)" 
                  subtitle="Chi tiết tỷ lệ giải quyết thành công của robot theo khối sản phẩm hàng tuần"
                  option={chatbotSuccessWeeklyOption} 
                  onTriggerAvaAnalysis={onTriggerAvaAnalysis}
                />
                <EChartCard 
                  title="TỶ LỆ CHATBOT HỖ TRỢ THÀNH CÔNG THEO SẢN PHẨM (THÁNG)" 
                  subtitle="Thống kê tỷ lệ giải quyết thành công của bot định kỳ theo tháng"
                  option={chatbotSuccessMonthlyOption} 
                  onTriggerAvaAnalysis={onTriggerAvaAnalysis}
                />
              </div>
              <EChartCard 
                title="TỶ LỆ THÀNH CÔNG & CSAT CỦA CHATBOT (Tuần 19/06 - 25/06)" 
                subtitle="So sánh tương quan giữa tỷ lệ thành công của Bot và điểm đánh giá hài lòng từ khách hàng"
                option={chatbotCSATOption} 
                height="320px"
                onTriggerAvaAnalysis={onTriggerAvaAnalysis}
              />
            </div>
          )}

          {/* BACKLOG TAB */}
          {selectedTab === 'backlog' && (
            <div className="space-y-6">
              <EChartCard 
                title="SỐ LƯỢNG TỒN ĐANG XỬ LÝ (Tuần 20 - Tuần 24)" 
                subtitle="Tỷ lệ chia sẻ hỗ trợ giữa TT Hỗ trợ và HTKT Khối Sản Xuất"
                option={backlogTrendsOption} 
                height="320px"
                onTriggerAvaAnalysis={onTriggerAvaAnalysis}
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <EChartCard 
                  title="BÁO CÁO SỐ LƯỢNG TỒN THEO KHỐI SẢN PHẨM TUẦN 24" 
                  subtitle="Tỉ lệ phân bố tồn đọng chi tiết theo khối"
                  option={backlogByBlockOption} 
                  onTriggerAvaAnalysis={onTriggerAvaAnalysis}
                />
                <EChartCard 
                  title="BÁO CÁO SỐ LƯỢNG TỒN THEO SẢN PHẨM TUẦN 24" 
                  subtitle="Top 5 sản phẩm tồn đọng nhiều nhất, các sản phẩm còn lại được gom gọn vào nhóm khác"
                  option={backlogByDetailOption} 
                  onTriggerAvaAnalysis={onTriggerAvaAnalysis}
                />
              </div>
            </div>
          )}
        </div>
      ) : (
        /* TABLE VIEW MODE */
        <div className="bg-white rounded-[12px] border border-[#E9EAEB] shadow-[0_4px_16px_0_rgba(0,0,0,0.04)] overflow-hidden animate-fade-in">
          {selectedTab === 'service' && (
            <div>
              <div className="p-4 border-b border-[#E9EAEB] bg-[#FAFAFA]">
                <h4 className="font-bold text-[13px] text-[#101828]">Bảng Thống Kê Hiệu Suất Phục Vụ</h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px] font-sans border-collapse">
                  <thead>
                    <tr className="bg-[#FAFAFA] border-b border-[#E9EAEB] text-[#717680] font-semibold">
                      <th className="p-3 pl-5">Thời gian</th>
                      <th className="p-3">Chatbot (Ngay)</th>
                      <th className="p-3">Nhân viên (Ngay)</th>
                      <th className="p-3">Hỗ trợ sau</th>
                      <th className="p-3 text-right pr-5">Tỉ lệ phục vụ ngay</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9EAEB] text-[#101828]">
                    {activeWeeklyServiceRates.map((row, i) => (
                      <tr key={i} className="hover:bg-[#EEF2FF]/40 transition-colors">
                        <td className="p-3 pl-5 font-medium">{row.week}</td>
                        <td className="p-3">{fmt(row.chatbotImmediate)}</td>
                        <td className="p-3">{fmt(row.employeeImmediate)}</td>
                        <td className="p-3">{fmt(row.supportLater)}</td>
                        <td className="p-3 text-right pr-5 text-[#3B52E3] font-semibold">{row.immediateRate}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {selectedTab === 'chatbot' && (
            <div>
              <div className="p-4 border-b border-[#E9EAEB] bg-[#FAFAFA]">
                <h4 className="font-bold text-[13px] text-[#101828]">Bảng Thống Kê Kênh Hỗ Trợ & CSAT Chatbot</h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px] font-sans border-collapse">
                  <thead>
                    <tr className="bg-[#FAFAFA] border-b border-[#E9EAEB] text-[#717680] font-semibold">
                      <th className="p-3 pl-5">Kênh/Sản phẩm</th>
                      <th className="p-3">Yêu cầu Chat</th>
                      <th className="p-3">Tổng đài</th>
                      <th className="p-3">Tỉ lệ thành công</th>
                      <th className="p-3 text-right pr-5">Tỉ lệ hài lòng (CSAT)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9EAEB] text-[#101828]">
                    {chatbotCSATByProductData.map((row, i) => (
                      <tr key={i} className="hover:bg-[#EEF2FF]/40 transition-colors">
                        <td className="p-3 pl-5 font-medium">{row.product}</td>
                        <td className="p-3">9.204</td>
                        <td className="p-3">15.420</td>
                        <td className="p-3 text-[#3B52E3] font-medium">{row.successRate}%</td>
                        <td className="p-3 text-right pr-5 font-semibold text-yellow-600">{row.csatRate}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {selectedTab === 'backlog' && (
            <div>
              <div className="p-4 border-b border-[#E9EAEB] bg-[#FAFAFA]">
                <h4 className="font-bold text-[13px] text-[#101828]">Bảng Thống Kê Tồn Đọng Chi Tiết Sản Phẩm</h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px] font-sans border-collapse">
                  <thead>
                    <tr className="bg-[#FAFAFA] border-b border-[#E9EAEB] text-[#717680] font-semibold">
                      <th className="p-3 pl-5">Tên sản phẩm</th>
                      <th className="p-3">Khối quản lý</th>
                      <th className="p-3">Số lượng tồn</th>
                      <th className="p-3 text-right pr-5">Tỉ lệ chiếm đóng</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9EAEB] text-[#101828]">
                    {activeBacklogByProductDetailData.map((row, i) => (
                      <tr key={i} className="hover:bg-[#EEF2FF]/40 transition-colors">
                        <td className="p-3 pl-5 font-medium">{row.productName}</td>
                        <td className="p-3 text-[#717680]">Khối SX {i % 2 === 0 ? 'TCKT' : 'DN'}</td>
                        <td className="p-3 font-semibold text-red-600">{row.count}</td>
                        <td className="p-3 text-right pr-5">{row.percentage}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

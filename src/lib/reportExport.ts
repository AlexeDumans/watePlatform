import type { ReportItem, ReportSnapshot } from '../types/platform';

export function getReportItems(snapshot: ReportSnapshot): ReportItem[] {
  return [
    { label: '现状评价', value: snapshot.level },
    { label: '主因归纳', value: snapshot.reason },
    { label: '优化建议', value: snapshot.action },
  ];
}

export function buildReportText(snapshot: ReportSnapshot) {
  return [
    '水资源承载力评估公报（模拟）',
    `更新时间：${snapshot.time}`,
    ...getReportItems(snapshot).map((item) => `${item.label}：${item.value}`),
  ].join('\n');
}

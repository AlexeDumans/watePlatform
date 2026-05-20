import { useEffect, useState } from 'react';
import { Download, RefreshCw, ShieldCheck } from 'lucide-react';
import { SectionTitle } from '../components/common/SectionTitle';
import { buildReportText, getReportItems } from '../lib/reportExport';
import type { ReportSnapshot } from '../types/platform';

export function AiReportSection({ snapshots }: { snapshots: ReportSnapshot[] }) {
  const [snapshotIndex, setSnapshotIndex] = useState(0);
  const snapshot = snapshots[snapshotIndex] ?? snapshots[0];
  const reportItems = snapshot ? getReportItems(snapshot) : [];

  useEffect(() => {
    if (snapshots.length === 0) return undefined;

    const timer = window.setInterval(() => {
      setSnapshotIndex((index) => (index + 1) % snapshots.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [snapshots.length]);

  useEffect(() => {
    setSnapshotIndex(0);
  }, [snapshots]);

  function handleDownload() {
    if (!snapshot) return;

    const content = buildReportText(snapshot);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `water-bulletin-${snapshot.time.replace(':', '')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  if (!snapshot) {
    return null;
  }

  return (
    <section id="report" className="snap-page px-5 py-20 sm:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <SectionTitle
          kicker="AI Report"
          title="最终界面收束到一份可解释、可导出的正式报告视图"
          description="这一段承担价值闭环：从风险预测与因果分析出发，生成管理者可直接阅读和决策的公报样式页面。"
        />
        <article className="panel report-sheet p-8 sm:p-10">
          <div className="flex items-start justify-between gap-6 border-b border-slate-900/10 pb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">AI Generated Bulletin</p>
              <h3 className="mt-3 font-title text-3xl text-slate-900">水资源承载力评估公报</h3>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">
                <RefreshCw size={13} className="report-refresh-icon" />
                自动更新中 · {snapshot.time}
              </div>
            </div>
            <ShieldCheck className="text-slate-500" />
          </div>
          <div className="space-y-5 pt-6">
            {reportItems.map((item) => (
              <div key={item.label} className="grid gap-2 border-b border-slate-900/10 pb-4 sm:grid-cols-[120px_1fr]">
                <p className="text-sm tracking-[0.2em] text-slate-500">{item.label}</p>
                <p className="text-base leading-7 text-slate-700">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-2">
            {snapshots.map((item, index) => (
              <button
                key={item.time}
                className={`h-1.5 flex-1 rounded-full transition ${index === snapshotIndex ? 'bg-slate-900' : 'bg-slate-200'}`}
                onClick={() => setSnapshotIndex(index)}
                type="button"
                aria-label={`切换到 ${item.time} 公报`}
              />
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-slate-900/10 bg-slate-100 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">图谱依据</p>
              <p className="mt-3 text-sm leading-7 text-slate-700">河流上游排放点、污水厂运行数据和预测降水变化共同构成风险传播链。</p>
            </div>
            <div className="rounded-[1.5rem] border border-slate-900/10 bg-slate-100 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">导出动作</p>
              <p className="mt-3 text-sm leading-7 text-slate-700">支持下载 PDF、公报归档与演示预约，完成业务转化闭环。</p>
            </div>
          </div>
          <button className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm text-white transition hover:bg-slate-700" onClick={handleDownload} type="button">
            <Download size={16} />
            下载模拟公报
          </button>
        </article>
      </div>
    </section>
  );
}

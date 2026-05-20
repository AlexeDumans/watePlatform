export function CtaSection() {
  return (
    <section id="cta" className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8">
      <div className="panel flex flex-col gap-8 p-8 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.28em] text-tide/75">Engineering Direction</p>
          <h2 className="mt-4 font-title text-4xl leading-tight text-foam">当前已切换为规范前端工程路线，可继续扩展为真实业务平台</h2>
          <p className="mt-4 text-base leading-7 text-mist/72">
            页面结构、技术区块和角色场景都已按设计文档重构为组件化表达，后续可以继续接入 React Router、ECharts、地图底图和真实 API。
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <a className="btn-primary" href="#technology">
            查看技术方案映射
          </a>
          <a className="btn-secondary" href="#report">
            查看公报版式
          </a>
        </div>
      </div>
    </section>
  );
}

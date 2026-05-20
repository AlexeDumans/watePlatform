import { chinaBoundaryPaths, chinaMapViewBox, chinaProvincePaths, chinaRiverNodes, chinaRiverPaths } from '../../data/chinaMapPaths';

type ChinaRiverPulseMapProps = {
  presentation?: 'panel' | 'background';
};

export function ChinaRiverPulseMap({ presentation = 'panel' }: ChinaRiverPulseMapProps) {
  const isBackground = presentation === 'background';

  return (
    <div className={`china-map-shell ${isBackground ? 'china-map-shell--background' : ''}`}>
      <svg className="china-map-canvas" viewBox={chinaMapViewBox} role="img" aria-label="完整全国地图背景与中原主要河流脉冲示意">
        <defs>
          <linearGradient id="chinaLand" x1="184" x2="714" y1="152" y2="492" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7ee6e6" stopOpacity="0.2" />
            <stop offset="0.48" stopColor="#d9ecf4" stopOpacity="0.12" />
            <stop offset="1" stopColor="#f5efe1" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="centralGlow" x1="358" x2="657" y1="250" y2="420" gradientUnits="userSpaceOnUse">
            <stop stopColor="#63d1d8" stopOpacity="0.52" />
            <stop offset="0.58" stopColor="#ff8b5d" stopOpacity="0.3" />
            <stop offset="1" stopColor="#f5efe1" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="riverGold" x1="230" x2="650" y1="250" y2="310" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f5efe1" stopOpacity="0.35" />
            <stop offset="0.42" stopColor="#ff8b5d" />
            <stop offset="1" stopColor="#63d1d8" />
          </linearGradient>
          <linearGradient id="riverBlue" x1="340" x2="650" y1="320" y2="420" gradientUnits="userSpaceOnUse">
            <stop stopColor="#63d1d8" stopOpacity="0.32" />
            <stop offset="0.55" stopColor="#63d1d8" />
            <stop offset="1" stopColor="#f5efe1" />
          </linearGradient>
          <filter id="mapBlur">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <filter id="mapSoft">
            <feGaussianBlur stdDeviation="1.8" />
          </filter>
          <filter id="riverGlow" x="-40%" y="-80%" width="180%" height="260%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feColorMatrix
              in="blur"
              result="glow"
              values="0 0 0 0 0.388 0 0 0 0 0.82 0 0 0 0 0.847 0 0 0 0.95 0"
            />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g className="china-map__province-layer" filter={isBackground ? 'url(#mapSoft)' : 'url(#mapBlur)'}>
          {chinaProvincePaths.map((province, index) => (
            <path
              key={`${province.code}-${index}`}
              className={`china-map__province ${province.isCentral ? 'china-map__province--central' : ''}`}
              d={province.d}
            />
          ))}
        </g>

        <g className="china-map__province-lines">
          {chinaProvincePaths.map((province, index) => (
            <path
              key={`${province.code}-line-${index}`}
              className={`china-map__province-line ${province.isCentral ? 'china-map__province-line--central' : ''}`}
              d={province.d}
            />
          ))}
        </g>

        <g className="china-map__boundary-lines">
          {chinaBoundaryPaths.map((boundary, index) => (
            <path key={`${boundary.name}-${index}`} className="china-map__boundary-line" d={boundary.d} />
          ))}
        </g>

        <g className="china-map__grid-lines">
          <path d="M223 236 C329 283 472 270 668 237" />
          <path d="M211 337 C358 310 516 348 690 393" />
          <path d="M315 191 C360 287 360 386 344 480" />
          <path d="M512 162 C486 272 492 385 535 481" />
        </g>

        <g className="china-map__rivers">
          <path className="river-line river-line--yellow" d={chinaRiverPaths.yellowRiver} />
          <path className="river-pulse river-pulse--yellow" d={chinaRiverPaths.yellowRiver} />
          <path className="river-pulse river-pulse--yellow river-pulse--delay" d={chinaRiverPaths.yellowRiver} />

          <path className="river-line river-line--blue" d={chinaRiverPaths.huaiRiver} />
          <path className="river-pulse river-pulse--blue river-pulse--slow" d={chinaRiverPaths.huaiRiver} />

          <path className="river-line river-line--blue river-line--thin" d={chinaRiverPaths.shayingRiver} />
          <path className="river-pulse river-pulse--blue river-pulse--thin river-pulse--delay" d={chinaRiverPaths.shayingRiver} />

          <path className="river-line river-line--blue river-line--thin" d={chinaRiverPaths.hanRiver} />
          <path className="river-pulse river-pulse--blue river-pulse--thin river-pulse--slow" d={chinaRiverPaths.hanRiver} />
        </g>

        <g className="china-map__nodes">
          {chinaRiverNodes.map((node, index) => (
            <g key={`${node.label}-${index}`} style={{ animationDelay: `${index * 0.22}s` }}>
              <circle cx={node.x} cy={node.y} r="12" className="river-node__halo" />
              <circle cx={node.x} cy={node.y} r="3.8" className="river-node__core" />
              <text x={node.x + 13} y={node.y - 9}>
                {node.label}
              </text>
            </g>
          ))}
        </g>
      </svg>

      {!isBackground && (
        <>
          <div className="absolute left-8 top-8 max-w-xs rounded-3xl border border-white/10 bg-ink/65 p-5 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.28em] text-tide/75">National Sensing Map</p>
            <p className="mt-3 font-title text-2xl leading-tight text-foam">完整全国底图，中原河网高亮</p>
            <p className="mt-3 text-sm leading-6 text-mist/68">基于省级边界与境界线数据绘制全国底图，黄河、淮河、沙颍河与汉江以脉冲光流串联。</p>
          </div>

          <div className="absolute inset-x-10 bottom-10 grid gap-4 sm:grid-cols-2">
            <div className="panel p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-tide/75">底图层</p>
              <p className="mt-3 text-sm leading-6 text-mist/70">全国轮廓作为弱化空间参照，聚焦中原水网。</p>
            </div>
            <div className="panel p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-signal/85">脉冲层</p>
              <p className="mt-3 text-sm leading-6 text-mist/70">主要河流以流动高光显示监测、预测和归因链路。</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

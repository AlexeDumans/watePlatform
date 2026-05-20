import { Building2, Factory, Globe2 } from 'lucide-react';

const footerSegments = [
  { label: 'Government', icon: Building2 },
  { label: 'Enterprise', icon: Factory },
  { label: 'Public Research', icon: Globe2 },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 text-sm text-mist/52 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>Water Intelligence Platform Prototype</p>
        <div className="flex gap-4">
          {footerSegments.map((segment) => {
            const SegmentIcon = segment.icon;

            return (
              <span key={segment.label} className="inline-flex items-center gap-2">
                <SegmentIcon size={14} />
                {segment.label}
              </span>
            );
          })}
        </div>
      </div>
    </footer>
  );
}

export function CyberBarcode({ label = 'SEC-ID' }: { label?: string }) {
  return (
    <div className="flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
      {/* SVG Barcode Bars */}
      <svg className="h-4 w-16 text-green-500/80 group-hover:text-purple-400 transition-colors" viewBox="0 0 70 18" fill="currentColor">
        <rect x="0" y="0" width="2" height="18" />
        <rect x="4" y="0" width="1" height="18" />
        <rect x="7" y="0" width="3" height="18" />
        <rect x="12" y="0" width="1" height="18" />
        <rect x="15" y="0" width="4" height="18" />
        <rect x="21" y="0" width="1" height="18" />
        <rect x="24" y="0" width="2" height="18" />
        <rect x="28" y="0" width="3" height="18" />
        <rect x="33" y="0" width="1" height="18" />
        <rect x="36" y="0" width="4" height="18" />
        <rect x="42" y="0" width="2" height="18" />
        <rect x="46" y="0" width="1" height="18" />
        <rect x="49" y="0" width="3" height="18" />
        <rect x="54" y="0" width="2" height="18" />
        <rect x="58" y="0" width="1" height="18" />
        <rect x="61" y="0" width="3" height="18" />
        <rect x="66" y="0" width="2" height="18" />
      </svg>
      <span className="text-[9px] font-mono tracking-widest text-green-400/80 group-hover:text-purple-300 transition-colors">
        {label}
      </span>
    </div>
  );
}

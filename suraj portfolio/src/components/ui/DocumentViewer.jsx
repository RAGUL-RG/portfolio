export default function DocumentViewer({ src, alt, className = "" }) {
  if (!src) {
    return null;
  }

  const isPdf = src.toLowerCase().endsWith(".pdf");

  if (isPdf) {
    return (
      <object
        data={src}
        type="application/pdf"
        className={`min-h-[28rem] w-full rounded-3xl border border-white/10 bg-slate-950/50 ${className}`}
      >
        <iframe src={src} title={alt} className="h-full min-h-[28rem] w-full rounded-3xl" />
      </object>
    );
  }

  return <img src={src} alt={alt} className={`w-full rounded-3xl object-cover ${className}`} loading="lazy" />;
}

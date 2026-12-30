export default function Img({ src, alt, className = '' }) {
  return (
    <div className={`overflow-hidden bg-gradient-to-br from-lagoon to-deep ${className}`}>
      <img src={src} alt={alt} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} className="h-full w-full object-cover" />
    </div>
  );
}

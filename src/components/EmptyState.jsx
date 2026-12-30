export default function EmptyState({ title, text, children }) {
  return <div className="card py-14 text-center"><h2 className="text-2xl">{title}</h2><p className="mx-auto mb-6 mt-2 max-w-md">{text}</p>{children}</div>;
}

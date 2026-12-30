export default function Field({ label, name, error, as: Tag = 'input', children, ...props }) {
  return (
    <label className="block text-sm font-semibold">{label}
      <Tag name={name} className={`input mt-1 ${error ? '!border-rose-500' : ''}`} aria-invalid={!!error} {...props}>{children}</Tag>
      {error && <span role="alert" className="mt-1 block text-rose-600 dark:text-rose-400">{error}</span>}
    </label>
  );
}

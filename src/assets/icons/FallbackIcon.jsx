export const FallbackIcon = ({ className, title }) => (
  <span
    className={`inline-flex items-center justify-center w-10 h-10 ${className || ''}`}
    title={title}
    style={{ fontSize: '1.5rem', fontWeight: 700 }}
  >
    {title?.charAt(0) || '?'}
  </span>
)

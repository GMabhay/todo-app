const VARIANTS = {
  primary: { backgroundColor: '#2563eb', color: '#ffffff' },
  secondary: { backgroundColor: '#e5e7eb', color: '#111827' },
  danger: { backgroundColor: '#fee2e2', color: '#b91c1c' },
};

export function Button({ children, variant = 'primary', style, ...props }) {
  return (
    <button
      style={{
        padding: '8px 14px',
        borderRadius: '6px',
        border: 'none',
        cursor: props.disabled ? 'not-allowed' : 'pointer',
        opacity: props.disabled ? 0.6 : 1,
        fontWeight: 600,
        ...VARIANTS[variant],
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
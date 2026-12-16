const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-hover active:bg-accent-active",
  outline:
    "border border-line bg-surface text-ink hover:bg-page active:bg-slate-200",
  ghost:
    "text-ink hover:bg-page active:bg-slate-200",
  light:
    "bg-surface text-ink hover:bg-page active:bg-slate-200",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-[6px] px-4 text-sm font-semibold transition-colors duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

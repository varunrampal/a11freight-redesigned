export function Button({
  as: Comp = "button",
  variant = "primary",
  className = "",
  ...props
}) {
const base =
"inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-amber-400/40";
const styles = {
primary: "bg-amber-400 text-slate-900 hover:brightness-95 shadow-lg shadow-slate-900/10",
secondary: "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50",
dark: "bg-slate-900 text-white hover:opacity-95 shadow-lg shadow-slate-900/15",
ghost: "bg-transparent text-slate-900 hover:bg-slate-100",
};
  return <Comp className={`${base} ${styles[variant]} ${className}`} {...props} />;
}

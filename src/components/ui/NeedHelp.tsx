// Put your campus security number between the quotes. Leave it empty to hide that button.
const SECURITY = "";

export default function NeedHelp() {
  const button = "rounded-lg px-4 py-2 font-semibold no-underline";
  return (
    <>
      {/* keeps the strip from covering the bottom of the page */}
      <div aria-hidden="true" style={{ height: 80, background: "#101C32" }} />
      <aside
        aria-label="Urgent help"
        className="fixed bottom-3 left-1/2 flex w-max max-w-[calc(100%-24px)] -translate-x-1/2 flex-wrap items-center justify-center gap-3 rounded-xl border px-4 py-2 text-sm shadow-xl"
        style={{ zIndex: 60, background: "#101C32", borderColor: "#A0B49B", color: "#fff" }}
      >
        <span>Need help now?</span>
        <a href="tel:112" className={button} style={{ background: "#b3261e", color: "#fff" }}>Call 112</a>
        {SECURITY && (
          <a href={`tel:${SECURITY}`} className={button} style={{ background: "#A0B49B", color: "#101C32" }}>
            Campus security
          </a>
        )}
      </aside>
    </>
  );
}

export default function SectionHeading({ title, subtitle, underline = false, center = false, action }) {
  return (
    <div className={`flex items-end justify-between gap-4 ${center ? "justify-center text-center" : ""}`}>
      <div>
        <h2 className="font-serif text-[30px] font-medium leading-tight text-ink sm:text-[40px]">{title}</h2>

        {underline && <span className={`mt-3 block h-[3px] w-12 rounded-full bg-primary ${center ? "mx-auto" : ""}`} />}

        {subtitle && <p className="mt-3 max-w-[360px] text-[15.5px] leading-[1.65] text-body">{subtitle}</p>}
      </div>

      {action && <div className="mb-3 shrink-0">{action}</div>}
    </div>
  );
}
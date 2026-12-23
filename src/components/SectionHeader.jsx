function SectionHeader({ title, subtitle, className = "" }) {
  return (
    <div className={`flex flex-col ${className}`}>
      <h2 className="text-slate-900 font-manrope font-semibold text-base">
        {title}
      </h2>

      {subtitle && (
        <p className="text-slate-500 font-inter font-normal text-xs">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;

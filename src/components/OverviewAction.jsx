function OverviewAction({ actions, value, onChange }) {
  return (
    <div className="mt-2.5 flex w-fit shrink-0 items-center justify-end self-end rounded-full bg-slate-100 p-1">
      {actions.map((action) => (
        <button
          key={action.value}
          type="button"
          onClick={() => onChange(action.value)}
          className={`rounded-full px-3 py-1 text-xs font-inter font-medium transition-all duration-300 ease-in-out ${
            value === action.value
              ? "bg-white text-textColor shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          {action.label}
        </button>
      ))}
    </div>
  );
}

export default OverviewAction;

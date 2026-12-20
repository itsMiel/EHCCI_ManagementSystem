import { ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

function CellGroupDropDown({ value, groups, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={ref} className="relative mt-3 flex w-fit justify-start">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-manrope font-semibold text-slate-800 "
      >
        Cell Group {value}

        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <ul className="absolute left-0 top-full z-10 mt-1 min-w-full overflow-hidden rounded-xl bg-white py-1 shadow-lg ring-1 ring-slate-200">
          {groups.map((g) => (
            <li key={g}>
              <button
                type="button"
                onClick={() => {
                  onChange(g)
                  setOpen(false)
                }}
                className={`w-full whitespace-nowrap px-3 py-1.5 text-left text-xs font-inter ${
                  value === g
                    ? 'bg-slate-100 font-semibold text-slate-900'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Cell Group {g}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CellGroupDropDown
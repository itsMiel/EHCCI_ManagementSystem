import { useState } from 'react'
import Icon from './Icon'

const ATTENDEE_TYPES = ['Parent', 'Youth', 'Kid']

function AttendeeType({ value, onChange }) {
  const [selectedType, setSelectedType] = useState('Parent')
  const currentType = value ?? selectedType

  function handleSelect(type) {
    if (value === undefined) {
      setSelectedType(type)
    }

    onChange?.(type)
  }

  return (
    <fieldset className="w-full">
      <legend className="mb-2 text-base font-semibold text-slate-800 font-manrope">
        Attendee Type
      </legend>

      <div className="mx-1.5 flex gap-2.5">
        {ATTENDEE_TYPES.map((type) => {
          const isSelected = currentType === type

          return (
            <button
              key={type}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelect(type)}
              className={`flex h-[50px] w-[74px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg border transition-colors ${
                isSelected
                  ? 'border-bgButton bg-bgButton text-white'
                  : 'border-border bg-slate-100 text-icon-color hover:bg-slate-200'
              }`}
            >
              <Icon name="users" aria-hidden="true" className="text-base" />
              <span className="text-xs font-medium font-inter">{type}</span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export default AttendeeType
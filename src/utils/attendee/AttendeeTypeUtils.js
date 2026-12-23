export function createAttendeeTypeHandler(value, setSelectedType, onChange) {
  return (type) => {
    if (value === undefined) {
      setSelectedType(type);
    }

    onChange?.(type);
  };
}

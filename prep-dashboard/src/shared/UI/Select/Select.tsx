import { useState } from "react";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  value: string;
  options: SelectOption[];
  placeholder?: string;
  onChange: (value: string) => void;
}

export const Select = ({
  value,
  options = [],
  placeholder = "Selecciona una opción",
  onChange,
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedLabel =
    options.find((option) => option.value === value)?.label ?? placeholder;

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-10 w-full items-center justify-between rounded-xl bg-[#4d4a4d] px-4 text-left text-sm text-white"
      >
        <span>{selectedLabel}</span>
        <span className="text-xl leading-none"></span>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl bg-[#545152] text-white shadow-lg">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className="block w-full px-5 py-3 text-left text-sm hover:bg-[#6d696a]"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

interface SelectFieldProps {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
  className?: string;
}

/**
 * BB-602: SelectField — styled <select> with ChevronDown icon overlay.
 * Uses appearance-none so the native arrow is hidden.
 */
export function SelectField({
  id,
  name,
  value,
  onChange,
  options,
  placeholder = 'Select…',
  required = false,
  className,
}: SelectFieldProps) {
  return (
    <div className={cn('relative', className)}>
      <select
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className={cn(
          'appearance-none w-full',
          'rounded-[16px] bg-white border border-slate-200/60',
          'px-4 py-3',
          'font-sans text-[14px] text-[#0a1b33]',
          'focus:outline-none focus:border-slate-400 transition-colors',
          !value && 'text-slate-400',
        )}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* ChevronDown overlay — pointer-events-none so it doesn't block the select */}
      <ChevronDown
        size={16}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
      />
    </div>
  );
}

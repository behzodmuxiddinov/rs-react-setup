import React from 'react';

export type SegmentOption<T extends string = string> = {
  label: React.ReactNode;
  value: T;
  disabled?: boolean;
};

type SegmentProps<T extends string = string> = {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
};

export function Segment<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
  fullWidth = false,
  disabled = false,
  className = '',
  ariaLabel = 'Options',
}: SegmentProps<T>) {
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  };
  return (
    <optgroup
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1 rounded-xl bg-gray-100 p-1
            ${fullWidth ? 'w-full' : ''}
            ${className}
        `}
    >
      {options.map((option) => {
        const active = value === option.value;
        const isDisabled = disabled || option.disabled;
        return (
          <option
            key={option.value}
            disabled={isDisabled}
            onClick={() => onChange(option.value)}
            className={`
              rounded-lg font-medium whitespace-nowrap
              transition-all duration-200
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-blue-500
              ${sizes[size]}
              ${fullWidth ? 'flex-1' : ''}
              ${active ? 'bg-white text-gray-900 shadow-sm' : 'bg-transparent text-gray-500 hover:text-gray-900'}
              ${isDisabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer'}`}
          >
            {option.label}
          </option>
        );
      })}
    </optgroup>
  );
}

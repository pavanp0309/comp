import { Star } from 'lucide-react';
import React, { type ReactNode, useState } from 'react';
import { Label, Radio, RadioGroup, type RadioGroupProps } from 'react-aria-components';

export interface RatingProps extends Omit<RadioGroupProps, 'value' | 'onChange'> {
  label?: string;
  value?: number;
  onChange?: (value: number) => void;
  icons?: ReactNode[];
  descriptions?: string[];
  maxValue?: number;
}

const getRatingColor = (progress: number) => {
  if (progress <= 1) return 'text-rating-1';
  if (progress <= 2) return 'text-rating-2';
  if (progress <= 3) return 'text-rating-3';
  if (progress <= 4) return 'text-rating-4';
  return 'text-rating-5';
};

export function Rating({
  label,
  value,
  onChange,
  icons,
  descriptions,
  maxValue = 5,
  ...props
}: RatingProps) {
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);
  const activeValue = hoveredValue ?? value ?? 0;

  const displayIcons = icons || Array(maxValue).fill(<Star />);

  return (
    <RadioGroup
      {...props}
      value={value?.toString()}
      onChange={(val) => onChange?.(Number(val))}
      className="flex flex-col gap-4 p-4"
      onMouseLeave={() => setHoveredValue(null)}
    >
      {label && <Label className="text-sm font-semibold text-soft">{label}</Label>}

      <div className="flex gap-6">
        {displayIcons.slice(0, maxValue).map((icon, index) => {
          const ratingValue = index + 1;
          const isActive = activeValue >= ratingValue;
          const colorClass = getRatingColor(ratingValue);

          return (
            <Radio
              key={ratingValue}
              value={ratingValue.toString()}
              onMouseEnter={() => setHoveredValue(ratingValue)}
              aria-label={`Rate ${ratingValue} stars`}
              className="group outline-none cursor-pointer flex flex-col items-center gap-2 focus-visible:ring-2 ring-info-400 rounded-lg p-1 transition-all"
            >
              <div
                className={`
                  transition-all duration-300 
                  ${isActive ? `${colorClass} scale-110` : 'text-dim scale-100'}
                `}
              >
                {React.isValidElement<Record<string, unknown>>(icon)
                  ? React.cloneElement(icon, {
                      size: 32,
                      strokeWidth: 1.5,
                      fill: isActive ? 'currentColor' : 'none',
                      fillOpacity: 0.15,
                    })
                  : icon}
              </div>
              {descriptions?.[index] && (
                <span
                  className={`
                  text-[10px] font-bold uppercase tracking-wider transition-colors
                  ${isActive ? colorClass : 'text-subtle'}
                `}
                >
                  {descriptions[index]}
                </span>
              )}
            </Radio>
          );
        })}
      </div>
    </RadioGroup>
  );
}

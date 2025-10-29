import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  onChange?: (value: string) => void;
  className?: string;
}

/**
 * 셀렉트 드롭다운 컴포넌트
 * @param options 옵션 목록
 * @param value 선택된 값 (제어 컴포넌트)
 * @param defaultValue 기본 선택값 (비제어 컴포넌트)
 * @param placeholder 플레이스홀더 텍스트
 * @param label 라벨 텍스트
 * @param error 에러 메시지
 * @param disabled 비활성화 여부
 * @param fullWidth 전체 너비 사용 여부
 * @param onChange 값 변경 핸들러
 */
export const Select = ({
  options,
  value,
  defaultValue,
  placeholder = '선택하세요',
  label,
  error,
  disabled = false,
  fullWidth = false,
  onChange,
  className
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value || defaultValue || '');
  const selectRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(option => option.value === selectedValue);

  // 외부 클릭으로 닫기
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 제어 컴포넌트 처리
  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);

  const handleSelect = (optionValue: string) => {
    setSelectedValue(optionValue);
    setIsOpen(false);
    onChange?.(optionValue);
  };

  const selectClasses = cn(
    'relative w-full px-3 py-2 text-sm text-left',
    'border border-gray-300 rounded-lg bg-white',
    'focus:outline-none focus:ring-2 focus:ring-[#8B4513] focus:border-transparent',
    'transition-all duration-200 cursor-pointer',
    'disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed',
    error && 'border-red-500 focus:ring-red-500',
    fullWidth ? 'w-full' : 'w-auto',
    className
  );

  return (
    <div className={fullWidth ? 'w-full' : 'w-auto'}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}

      <div ref={selectRef} className="relative">
        <div
          className={selectClasses}
          onClick={() => !disabled && setIsOpen(!isOpen)}
        >
          <span className={selectedOption ? 'text-gray-900' : 'text-gray-500'}>
            {selectedOption?.label || placeholder}
          </span>
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
            <svg
              className={cn(
                'h-5 w-5 text-gray-400 transition-transform',
                isOpen && 'transform rotate-180'
              )}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>

        {isOpen && !disabled && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
            {options.map((option) => (
              <div
                key={option.value}
                className={cn(
                  'px-3 py-2 cursor-pointer transition-colors',
                  'hover:bg-gray-100',
                  option.disabled && 'text-gray-400 cursor-not-allowed',
                  selectedValue === option.value && 'bg-[#8B4513] text-white hover:bg-[#654321]'
                )}
                onClick={() => !option.disabled && handleSelect(option.value)}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};
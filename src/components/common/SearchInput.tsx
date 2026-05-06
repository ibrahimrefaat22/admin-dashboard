// ============================================
// SEARCH INPUT COMPONENT
// ============================================

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  width?: string;
  style?: React.CSSProperties;
  autoFocus?: boolean;
}

const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  debounceMs = 0,
  width = '280px',
  style,
  autoFocus = false,
}) => {
  const [localValue, setLocalValue] = useState<string>(value);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setLocalValue(newValue);

      if (debounceMs > 0) {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
          onChange(newValue);
        }, debounceMs);
      } else {
        onChange(newValue);
      }
    },
    [onChange, debounceMs]
  );

  const handleClear = useCallback(() => {
    setLocalValue('');
    onChange('');
    inputRef.current?.focus();
  }, [onChange]);

  return (
    <div
      style={{
        position: 'relative',
        width,
        ...style,
      }}
    >
      <Search
        size={16}
        style={{
          position: 'absolute',
          left: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: isFocused ? 'var(--primary-500)' : 'var(--text-tertiary)',
          transition: 'var(--transition-fast)',
          pointerEvents: 'none',
        }}
      />
      <input
        ref={inputRef}
        type="text"
        value={localValue}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        style={{
          width: '100%',
          height: '38px',
          padding: '0 36px 0 38px',
          fontSize: '14px',
          color: 'var(--text-primary)',
          background: 'var(--bg-secondary)',
          border: `1.5px solid ${isFocused ? 'var(--primary-400)' : 'var(--border-color)'}`,
          borderRadius: 'var(--border-radius-sm)',
          transition: 'var(--transition-fast)',
          outline: 'none',
          boxShadow: isFocused ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : 'none',
        }}
      />
      {localValue && (
        <button
          onClick={handleClear}
          style={{
            position: 'absolute',
            right: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '22px',
            height: '22px',
            borderRadius: '50%',
            background: 'var(--bg-tertiary)',
            color: 'var(--text-tertiary)',
            cursor: 'pointer',
            transition: 'var(--transition-fast)',
          }}
        >
          <X size={12} />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
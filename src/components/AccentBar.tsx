import React, { useRef, useState } from 'react';

const LOWER_CHARS = ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'ù', 'û', 'ô', 'î', 'ï', 'œ', "'", '-'];
const UPPER_CHARS = ['É', 'È', 'Ê', 'Ë', 'À', 'Â', 'Ç', 'Ù', 'Û', 'Ô', 'Î', 'Ï', 'Œ', "'", '-'];

interface AccentBarProps {
  onInsert: (char: string) => void;
  compact?: boolean;
}

export const AccentBar: React.FC<AccentBarProps> = ({ onInsert, compact = false }) => {
  const [uppercase, setUppercase] = useState(false);
  const chars = uppercase ? UPPER_CHARS : LOWER_CHARS;

  return (
    <div
      className={`accent-bar ${compact ? 'accent-bar--compact' : ''}`}
      role="toolbar"
      aria-label="Barre d’accents français"
    >
      <span className="accent-bar__label">Accents FR</span>
      <button
        type="button"
        className={`accent-bar__shift ${uppercase ? 'is-active' : ''}`}
        onMouseDown={(e) => {
          e.preventDefault();
          setUppercase((prev) => !prev);
        }}
        title="Majuscules / Minuscules"
      >
        {uppercase ? 'MAJ' : 'min'}
      </button>
      <div className="accent-bar__keys">
        {chars.map((ch) => (
          <button
            key={ch}
            type="button"
            className="accent-bar__key"
            onMouseDown={(e) => {
              e.preventDefault();
              onInsert(ch);
            }}
            aria-label={`Insérer ${ch}`}
          >
            {ch}
          </button>
        ))}
      </div>
    </div>
  );
};

interface FrenchInputProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  id?: string;
  disabled?: boolean;
  compactBar?: boolean;
  inlineWidth?: boolean;
  className?: string;
  onEnter?: () => void;
}

export const FrenchInput: React.FC<FrenchInputProps> = ({
  value,
  onChange,
  placeholder,
  id,
  disabled,
  compactBar = false,
  inlineWidth = false,
  className = '',
  onEnter,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const insertChar = (char: string) => {
    if (disabled) return;
    const el = inputRef.current;
    if (!el) {
      onChange(value + char);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const next = value.slice(0, start) + char + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + char.length, start + char.length);
    });
  };

  return (
    <div className={`french-field ${inlineWidth ? 'french-field--inline' : ''} ${className}`}>
      <input
        ref={inputRef}
        id={id}
        type="text"
        className="french-field__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete="off"
        spellCheck={false}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && onEnter) {
            e.preventDefault();
            onEnter();
          }
        }}
      />
      {!disabled && <AccentBar onInsert={insertChar} compact={compactBar} />}
    </div>
  );
};

interface FrenchTextareaProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  rows?: number;
  id?: string;
  disabled?: boolean;
}

export const FrenchTextarea: React.FC<FrenchTextareaProps> = ({
  value,
  onChange,
  placeholder,
  rows = 4,
  id,
  disabled,
}) => {
  const areaRef = useRef<HTMLTextAreaElement>(null);

  const insertChar = (char: string) => {
    if (disabled) return;
    const el = areaRef.current;
    if (!el) {
      onChange(value + char);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const next = value.slice(0, start) + char + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + char.length, start + char.length);
    });
  };

  return (
    <div className="french-field">
      <textarea
        ref={areaRef}
        id={id}
        rows={rows}
        className="french-field__textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        spellCheck={false}
      />
      {!disabled && <AccentBar onInsert={insertChar} />}
    </div>
  );
};

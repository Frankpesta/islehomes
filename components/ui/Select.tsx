'use client';

import { forwardRef, useCallback, useEffect, useId, useImperativeHandle, useRef, useState, type KeyboardEvent } from 'react';

type Props<T extends string> = {
  /** Id of the trigger; a <label htmlFor={id}> names it and focuses it on click. */
  id: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
  onBlur?: () => void;
  name?: string;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
};

/**
 * Styled single select following the WAI-ARIA "select-only combobox" pattern:
 * a button with role="combobox" controlling a listbox via aria-activedescendant.
 * Keys — closed: ↑ ↓ Enter Space Alt+↓ open, Home/End jump, typing selects by first letter;
 * open: ↑ ↓ Home End PageUp PageDown move, Enter/Space/Tab choose, Esc closes. Options are 44 px tall.
 */
function SelectInner<T extends string>(
  { id, value, options, onChange, onBlur, name, ...aria }: Props<T>,
  ref: React.ForwardedRef<HTMLButtonElement>,
) {
  const listId = useId();
  const optionId = (i: number) => `${listId}-opt-${i}`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => Math.max(0, options.indexOf(value)));
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });
  useImperativeHandle(ref, () => button.current as HTMLButtonElement);

  const selectedIndex = Math.max(0, options.indexOf(value));

  const openList = useCallback(
    (at = selectedIndex) => {
      setActive(at);
      setOpen(true);
    },
    [selectedIndex],
  );

  const choose = (i: number) => {
    const next = options[i];
    if (next !== undefined && next !== value) onChange(next);
    setOpen(false);
  };

  // Keep the active option in view.
  useEffect(() => {
    if (!open) return;
    list.current?.querySelector<HTMLElement>(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active]);

  // Close on outside pointer.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [open]);

  const typeahead = (key: string) => {
    const now = Date.now();
    const t = typed.current;
    t.text = now - t.at > 600 ? key : t.text + key;
    t.at = now;
    const q = t.text.toLowerCase();
    const from = open ? active : selectedIndex;
    const order = [...options.keys()].map((k) => (from + 1 + k) % options.length);
    const hit = order.find((i) => options[i]!.toLowerCase().startsWith(q));
    if (hit === undefined) return;
    if (open) setActive(hit);
    else onChange(options[hit]!);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    if (!open) {
      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowUp':
        case 'Enter':
        case ' ':
          e.preventDefault();
          openList();
          return;
        case 'Home':
          e.preventDefault();
          openList(0);
          return;
        case 'End':
          e.preventDefault();
          openList(last);
          return;
      }
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) typeahead(e.key);
      return;
    }
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (e.altKey) return;
        setActive((a) => Math.min(last, a + 1));
        return;
      case 'ArrowUp':
        e.preventDefault();
        if (e.altKey) choose(active);
        else setActive((a) => Math.max(0, a - 1));
        return;
      case 'Home':
        e.preventDefault();
        setActive(0);
        return;
      case 'End':
        e.preventDefault();
        setActive(last);
        return;
      case 'PageDown':
        e.preventDefault();
        setActive((a) => Math.min(last, a + 10));
        return;
      case 'PageUp':
        e.preventDefault();
        setActive((a) => Math.max(0, a - 10));
        return;
      case 'Enter':
      case ' ':
        e.preventDefault();
        choose(active);
        return;
      case 'Tab':
        choose(active);
        return;
      case 'Escape':
        e.preventDefault();
        setOpen(false);
        return;
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) typeahead(e.key);
  };

  return (
    <div className="select" ref={root}>
      <button
        ref={button}
        id={id}
        name={name}
        type="button"
        role="combobox"
        className="select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-invalid={aria['aria-invalid']}
        aria-describedby={aria['aria-describedby']}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        onBlur={(e) => {
          if (!root.current?.contains(e.relatedTarget as Node)) {
            setOpen(false);
            onBlur?.();
          }
        }}
      >
        <span>{value}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <ul ref={list} id={listId} role="listbox" aria-labelledby={id} className="select-list" hidden={!open} tabIndex={-1}>
        {options.map((opt, i) => (
          <li
            key={opt}
            id={optionId(i)}
            role="option"
            aria-selected={opt === value}
            data-active={open && i === active ? true : undefined}
            onPointerMove={() => setActive(i)}
            onPointerDown={(e) => e.preventDefault() /* keep focus on the combobox */}
            onClick={() => {
              choose(i);
              button.current?.focus();
            }}
          >
            <span>{opt}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const Select = forwardRef(SelectInner) as <T extends string>(
  props: Props<T> & { ref?: React.ForwardedRef<HTMLButtonElement> },
) => ReturnType<typeof SelectInner>;

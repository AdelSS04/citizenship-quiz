import type { ButtonHTMLAttributes } from 'react';
import styles from './common.module.css';

/** Rounded toggle button; pass `pressed` for toggles. */
export function PillButton({ pressed, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { pressed?: boolean }) {
  return <button type="button" aria-pressed={pressed} className={`${styles.pill} ${className ?? ''}`} {...rest} />;
}

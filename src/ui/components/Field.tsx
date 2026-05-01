import type { ReactNode } from 'react';
import styles from './Field.module.css';

interface FieldProps {
  label: string;
  required?: boolean;
  htmlFor?: string;
  children: ReactNode;
}

export function Field({ label, required, htmlFor, children }: FieldProps) {
  return (
    <div className={styles.field}>
      <label
        className={`${styles.label}${required ? ` ${styles.required}` : ''}`}
        htmlFor={htmlFor}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

export const fieldControlClass = styles.control;
export const fieldRowClass = styles.row;

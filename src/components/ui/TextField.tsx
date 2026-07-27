import type { InputHTMLAttributes } from 'react';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  optional?: boolean;
}

export function TextField({ id, label, optional = false, ...props }: TextFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-light-body">
        {label}{' '}
        {optional ? (
          <span className="font-normal opacity-60">(optional)</span>
        ) : (
          <span aria-hidden="true" className="text-primary">
            *
          </span>
        )}
      </label>
      <input
        id={id}
        required={!optional}
        className="rounded-md border border-light-input bg-light px-3 py-2.5 text-sm text-light-foreground outline-none transition-all placeholder:text-light-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
        {...props}
      />
    </div>
  );
}

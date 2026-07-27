import { useState, type FormEvent } from 'react';
import { earlyAccess } from '../../content/home';
import type { EarlyAccessValues } from '../../types/content';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { TextField } from '../ui/TextField';

const emptyValues: EarlyAccessValues = { name: '', organization: '', email: '', role: '' };

interface EarlyAccessProps {
  onSubmit?: (values: EarlyAccessValues) => Promise<void> | void;
}

export function EarlyAccess({ onSubmit }: EarlyAccessProps) {
  const [values, setValues] = useState<EarlyAccessValues>(emptyValues);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof EarlyAccessValues) => (event: { target: { value: string } }) =>
    setValues((current) => ({ ...current, [field]: event.target.value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    await onSubmit?.(values);
    setSubmitting(false);
    setSubmitted(true);
    setValues(emptyValues);
  };

  return (
    <Section id="early-access" tone="light" labelledBy="early-access-heading">
      <Container>
        <div className="mx-auto max-w-xl">
          <div className="rounded-xl border border-light-border bg-light-card p-8 shadow-light-panel md:p-10">
            <h2
              id="early-access-heading"
              className="mb-3 text-2xl font-bold text-light-foreground md:text-3xl"
            >
              {earlyAccess.headline}
            </h2>
            <p className="mb-8 text-sm leading-relaxed text-light-muted">{earlyAccess.subtext}</p>

            {submitted ? (
              <p role="status" className="text-sm font-medium text-primary">
                {earlyAccess.successMessage}
              </p>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <TextField
                    id="name"
                    label="Name"
                    placeholder="Jane Smith"
                    value={values.name}
                    onChange={update('name')}
                  />
                  <TextField
                    id="organization"
                    label="Organization"
                    placeholder="Metro Transit Authority"
                    value={values.organization}
                    onChange={update('organization')}
                  />
                </div>

                <TextField
                  id="email"
                  type="email"
                  label="Work email"
                  placeholder="jane@metrotransit.gov"
                  value={values.email}
                  onChange={update('email')}
                />

                <TextField
                  id="role"
                  label="Role / Title"
                  optional
                  placeholder="Director of Planning"
                  value={values.role}
                  onChange={update('role')}
                />

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full rounded-md bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90 disabled:opacity-60"
                >
                  {earlyAccess.submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}

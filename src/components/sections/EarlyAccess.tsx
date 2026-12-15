import { useState, type FormEvent } from 'react';
import { earlyAccess } from '../../content/home';
import { legalPaths, site } from '../../content/site';
import { EarlyAccessError, submitEarlyAccess } from '../../lib/earlyAccess';
import type { EarlyAccessSubmission, EarlyAccessValues } from '../../types/content';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { TextField } from '../ui/TextField';

const emptyValues: EarlyAccessValues = { name: '', organization: '', email: '', role: '' };

type Status = 'idle' | 'submitting' | 'success' | 'invalid' | 'failed';

interface EarlyAccessProps {
  /** Defaults to posting to the /api/early-access function. Override in tests or stories. */
  onSubmit?: (submission: EarlyAccessSubmission) => Promise<void> | void;
}

export function EarlyAccess({ onSubmit = submitEarlyAccess }: EarlyAccessProps) {
  const [values, setValues] = useState<EarlyAccessValues>(emptyValues);
  const [status, setStatus] = useState<Status>('idle');

  const update = (field: keyof EarlyAccessValues) => (event: { target: { value: string } }) =>
    setValues((current) => ({ ...current, [field]: event.target.value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    // Honeypot: invisible to people, filled in by bots. Read from the DOM because
    // it is intentionally not part of the controlled form state.
    const website = String(new FormData(event.currentTarget).get('website') ?? '');

    setStatus('submitting');
    try {
      await onSubmit({ ...values, website });
      setValues(emptyValues);
      setStatus('success');
    } catch (error) {
      setStatus(error instanceof EarlyAccessError && error.kind === 'invalid' ? 'invalid' : 'failed');
    }
  };

  const submitting = status === 'submitting';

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

            {status === 'success' ? (
              <p role="status" className="text-sm font-medium text-primary">
                {earlyAccess.successMessage}
              </p>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <TextField
                    id="name"
                    name="name"
                    label="Name"
                    placeholder="Jane Smith"
                    autoComplete="name"
                    maxLength={100}
                    value={values.name}
                    onChange={update('name')}
                  />
                  <TextField
                    id="organization"
                    name="organization"
                    label="Organization"
                    placeholder="Metro Transit Authority"
                    autoComplete="organization"
                    maxLength={150}
                    value={values.organization}
                    onChange={update('organization')}
                  />
                </div>

                <TextField
                  id="email"
                  name="email"
                  type="email"
                  label="Work email"
                  placeholder="jane@metrotransit.gov"
                  autoComplete="email"
                  maxLength={254}
                  value={values.email}
                  onChange={update('email')}
                />

                <TextField
                  id="role"
                  name="role"
                  label="Role / Title"
                  optional
                  placeholder="Director of Planning"
                  autoComplete="organization-title"
                  maxLength={100}
                  value={values.role}
                  onChange={update('role')}
                />

                {/* Honeypot — see handleSubmit. Off-screen rather than display:none, which some bots skip. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                {(status === 'invalid' || status === 'failed') && (
                  <p role="alert" className="text-sm text-red-600">
                    {status === 'invalid' ? (
                      earlyAccess.invalidMessage
                    ) : (
                      <>
                        {earlyAccess.failureMessage}{' '}
                        <a href={`mailto:${site.email}`} className="font-medium underline underline-offset-2">
                          {site.email}
                        </a>
                        .
                      </>
                    )}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full rounded-md bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90 disabled:opacity-60"
                >
                  {submitting ? earlyAccess.submittingLabel : earlyAccess.submitLabel}
                </button>

                <p className="text-center text-xs leading-relaxed text-light-muted">
                  {earlyAccess.privacyNote.text}{' '}
                  <a href={legalPaths.privacy} className="font-medium underline underline-offset-2">
                    {earlyAccess.privacyNote.linkLabel}
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}

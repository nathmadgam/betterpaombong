import { useId, useRef, useState } from 'react';
import { CONTACT_EMAIL } from '../../data/site';
import {
  MAX_LENGTH,
  TOPICS,
  toIssueUrl,
  toMailUrl,
  toPlainText,
  type ContactMessage,
} from '../../lib/contactMessage';
import { cn } from '../../lib/utils';
import { buttonClass } from '../ui/buttonClass';

const labelClass = 'block font-display text-base font-semibold text-ed-ink';
const hintClass = 'mt-0.5 text-[15px] text-ed-ink-2';
const fieldClass =
  'mt-2 block w-full border border-ed-ink-2 bg-ed-paper px-3.5 py-3 text-base text-ed-ink hover:border-ed-navy';

/**
 * Writes the visitor's message into a GitHub issue or an email draft. The site
 * has no server, so nothing is sent until the visitor sends it there.
 */
export default function ContactForm() {
  const [message, setMessage] = useState<ContactMessage>({
    topic: TOPICS[0].value,
    page: '',
    text: '',
  });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const textRef = useRef<HTMLTextAreaElement>(null);
  const id = useId();

  const update = (change: Partial<ContactMessage>) => {
    setMessage({ ...message, ...change });
    setStatus('');
    if (change.text?.trim()) setError('');
  };

  /** Runs the action, or points at the message box when it is empty. */
  const send = (action: () => void) => {
    if (message.text.trim()) {
      action();
    } else {
      setError('Write your message first.');
      textRef.current?.focus();
    }
  };

  const copy = () =>
    navigator.clipboard.writeText(toPlainText(message)).then(
      () => setStatus('Copied. You can now paste it in a chat or an email.'),
      () =>
        setStatus(
          'Your browser did not allow copying. Select the text above and copy it yourself.'
        )
    );

  return (
    <form
      noValidate
      onSubmit={e => {
        e.preventDefault();
        send(() => window.open(toIssueUrl(message), '_blank', 'noopener'));
      }}
      className="space-y-7"
    >
      <fieldset>
        <legend className={labelClass}>What is it about?</legend>
        <div className="mt-2 grid gap-x-6 sm:grid-cols-2">
          {TOPICS.map(({ value, label }) => (
            <label
              key={value}
              className="flex min-h-11 cursor-pointer items-center gap-3 text-ed-ink hover:text-ed-navy"
            >
              <input
                type="radio"
                name={`${id}-topic`}
                value={value}
                checked={message.topic === value}
                onChange={() => update({ topic: value })}
                className="h-5 w-5 shrink-0"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={`${id}-page`} className={labelClass}>
          Which page? (optional)
        </label>
        <p id={`${id}-page-hint`} className={hintClass}>
          Its name or its address, whichever is easier.
        </p>
        <input
          id={`${id}-page`}
          type="text"
          maxLength={200}
          aria-describedby={`${id}-page-hint`}
          value={message.page}
          onChange={e => update({ page: e.target.value })}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor={`${id}-text`} className={labelClass}>
          Your message
        </label>
        <p id={`${id}-text-hint`} className={hintClass}>
          English or Filipino. If something is wrong, say what the right answer
          is and where you saw it.
        </p>
        <textarea
          id={`${id}-text`}
          ref={textRef}
          rows={7}
          maxLength={MAX_LENGTH}
          aria-describedby={`${id}-text-hint ${id}-error`}
          aria-invalid={Boolean(error)}
          value={message.text}
          onChange={e => update({ text: e.target.value })}
          className={cn(fieldClass, error && 'border-ed-red')}
        />
        <div className="mt-1.5 flex justify-between gap-4 text-sm">
          <p id={`${id}-error`} role="alert" className="text-ed-red">
            {error}
          </p>
          <p className="shrink-0 tabular-nums text-ed-ink-2">
            {message.text.length} / {MAX_LENGTH}
          </p>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap gap-3">
          <button type="submit" className={buttonClass.primary}>
            Continue on GitHub
          </button>
          {CONTACT_EMAIL && (
            <button
              type="button"
              onClick={() =>
                send(() => window.location.assign(toMailUrl(message)))
              }
              className={buttonClass.secondary}
            >
              Email us
            </button>
          )}
          <button
            type="button"
            onClick={() => send(copy)}
            className={buttonClass.secondary}
          >
            Copy message
          </button>
        </div>
        <p role="status" className="mt-3 min-h-6 text-[15px] text-ed-ink">
          {status}
        </p>
      </div>
    </form>
  );
}

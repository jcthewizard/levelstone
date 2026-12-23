'use client';

import { useEffect, useRef, useState } from 'react';
import { CONTACT, FORM_ENDPOINT } from '../lib/site';

const TIMEOUT_MS = 30000;

const DRAFT_SUBJECTS = {
  installer: (fields) => `Installer interest list: ${fields.company}`,
  inquiry: (fields) => `New ${fields.projectType} Inquiry from ${fields.fullName}`,
};

// Only used while FORM_ENDPOINT is empty.
function emailDraft(formName, fields) {
  const answers = Object.entries(fields)
    .filter(([, answer]) => answer)
    .map(([name, answer]) => {
      const words = name.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);
      return `${words[0].toUpperCase()}${words.slice(1)}: ${answer}`;
    });
  const subject = encodeURIComponent(DRAFT_SUBJECTS[formName](fields));
  const body = encodeURIComponent(answers.join('\n').replace(/\r?\n/g, '\r\n'));
  return `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
}

// Sends a form to google-apps-script/Code.gs. `status` is 'idle', 'sending', 'sent', 'failed' or
// 'drafted', and only becomes 'sent' once the script confirms that the entry was saved.
export function useFormSubmission(formName) {
  const [status, setStatus] = useState('idle');
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));

    if (!FORM_ENDPOINT) {
      window.location.href = emailDraft(formName, fields);
      setStatus('drafted');
      return;
    }

    setStatus('sending');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        // Apps Script can't answer the CORS preflight that application/json would trigger.
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          form: formName,
          secondsOpen: (Date.now() - openedAt.current) / 1000,
          fields,
        }),
        signal: AbortSignal.timeout?.(TIMEOUT_MS),
      });
      const result = await response.json();
      setStatus(result.ok ? 'sent' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  return { status, handleSubmit };
}

// A field people never see. Code.gs rejects any entry that fills it in.
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <label>
        Leave this blank
        <input name="subject" type="text" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

// Goes above the submit button, and shows only when the visitor has something left to do.
export function FormNotice({ status }) {
  const ref = useRef(null);
  const failed = status === 'failed';
  const visible = failed || status === 'drafted';

  useEffect(() => {
    if (visible) ref.current.scrollIntoView({ block: 'center' });
  }, [visible]);

  if (!visible) return null;

  return (
    <p
      ref={ref}
      role="alert"
      className={`font-body text-sm leading-relaxed rounded-lg p-6 ${failed ? 'text-on-error-container bg-error-container/60' : 'text-on-surface bg-surface-container-low border-l-4 border-secondary'}`}
    >
      {failed
        ? 'We couldn’t confirm that your form went through. Your answers are still here, so please try again. If it keeps happening, email '
        : 'One more step: your answers are in an email that should have just opened. Press send there to finish. If no email opened, write to '}
      <a className="underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call{' '}
      <a className="underline underline-offset-4 whitespace-nowrap" href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
    </p>
  );
}

// Replaces the form once it's sent. The form is much taller, so bring this into view.
export function FormSuccess({ title, children }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current.focus({ preventScroll: true });
    ref.current.scrollIntoView({ block: 'center' });
  }, []);

  return (
    <div
      ref={ref}
      role="status"
      tabIndex={-1}
      className="p-8 md:p-12 bg-surface-container-low rounded-lg border-l-4 border-secondary text-center focus:outline-none"
    >
      <span aria-hidden="true" className="material-symbols-outlined text-5xl text-secondary mb-4">check_circle</span>
      <h3 className="font-serif text-3xl mb-2">{title}</h3>
      <p className="font-body text-on-surface-variant">{children}</p>
    </div>
  );
}

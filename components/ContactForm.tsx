'use client';

import React, { useState } from 'react';
import { CONTACT_FORM } from '@/lib/siteConfig';

export default function ContactForm({ lang }: { lang: 'en' | 'bg' }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [note, setNote] = useState('');
  const bg = lang === 'bg';

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setState('sending');
    setNote('');
    try {
      const response = await fetch(CONTACT_FORM.endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!response.ok) throw new Error(String(response.status));
      setState('sent');
      form.reset();
    } catch {
      setState('error');
      setNote(bg ? 'Формулярът не тръгна. Ползвай пощата по-долу.' : 'The form did not send. Use the mail link below.');
    }
  }

  return (
    <form data-testid="contact-form" className="surface-card mt-6 grid max-w-xl gap-4 border border-[#CBD5E1] p-5 sm:p-6" onSubmit={onSubmit}>
      <input type="hidden" name="_subject" value="PDFDaVinci contact" />
      <input type="hidden" name="_template" value="table" />
      <label className="ui-label">
        {bg ? 'Име' : 'Name'}
        <input name="name" required className="ui-field" autoComplete="name" />
      </label>
      <label className="ui-label">
        {bg ? 'Имейл' : 'Email'}
        <input name="email" type="email" required className="ui-field" autoComplete="email" />
      </label>
      <label className="ui-label">
        {bg ? 'Съобщение' : 'Message'}
        <textarea name="message" required rows={5} className="ui-field min-h-[140px] resize-y" />
      </label>
      <button type="submit" disabled={state === 'sending'} className="ui-btn w-full sm:w-auto">
        {state === 'sending' ? (bg ? 'Изпраща се…' : 'Sending…') : bg ? 'Изпрати' : 'Send'}
      </button>
      {state === 'sent' && <p className="ui-alert-success mt-0 text-sm font-semibold text-emerald-900" data-testid="contact-sent">{bg ? 'Съобщението е изпратено.' : 'The message was sent.'}</p>}
      {state === 'error' && <p className="ui-alert-error mt-0" data-testid="contact-error">{note}</p>}
      <p className="text-sm text-slate-700">
        <a className="font-bold text-[#1D4ED8]" href={`mailto:${CONTACT_FORM.email}`}>{CONTACT_FORM.email}</a>
        {' · '}
        <a className="font-bold text-[#1D4ED8]" href="mailto:support@pdfdavinci.com">support@pdfdavinci.com</a>
      </p>
    </form>
  );
}

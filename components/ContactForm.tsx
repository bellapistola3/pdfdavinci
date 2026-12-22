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
    <form data-testid="contact-form" className="mt-6 grid max-w-lg gap-3" onSubmit={onSubmit}>
      <input type="hidden" name="_subject" value="PDFDaVinci contact" />
      <input type="hidden" name="_template" value="table" />
      <label className="text-sm font-semibold text-slate-800">
        {bg ? 'Име' : 'Name'}
        <input name="name" required className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
      </label>
      <label className="text-sm font-semibold text-slate-800">
        {bg ? 'Имейл' : 'Email'}
        <input name="email" type="email" required className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
      </label>
      <label className="text-sm font-semibold text-slate-800">
        {bg ? 'Съобщение' : 'Message'}
        <textarea name="message" required rows={5} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
      </label>
      <button type="submit" disabled={state === 'sending'} className="min-h-11 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-60">
        {state === 'sending' ? (bg ? 'Изпраща се…' : 'Sending…') : bg ? 'Изпрати' : 'Send'}
      </button>
      {state === 'sent' && <p className="text-sm font-semibold text-emerald-800" data-testid="contact-sent">{bg ? 'Съобщението е изпратено.' : 'The message was sent.'}</p>}
      {state === 'error' && <p className="text-sm font-semibold text-red-700" data-testid="contact-error">{note}</p>}
      <p className="text-sm text-slate-700">
        <a className="font-bold text-indigo-700" href={`mailto:${CONTACT_FORM.email}`}>{CONTACT_FORM.email}</a>
        {' · '}
        <a className="font-bold text-indigo-700" href="mailto:support@pdfdavinci.com">support@pdfdavinci.com</a>
      </p>
    </form>
  );
}

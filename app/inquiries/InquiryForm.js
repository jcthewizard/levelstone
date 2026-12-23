'use client';

import { useState } from 'react';
import { FormNotice, FormSuccess, Honeypot, useFormSubmission } from '../components/form';

// When you add a field here, add it to google-apps-script/Code.gs too, or it won't be saved.

const labelClass = 'block font-label text-[10px] uppercase tracking-[0.3em] text-on-surface-variant mb-4';
const inputClass =
  'w-full bg-transparent border-0 border-b border-outline-variant/30 py-4 focus:ring-0 focus:outline-none focus:border-primary px-0 font-serif text-2xl placeholder:text-stone-300 transition-all duration-400 scroll-mt-40';

export default function InquiryForm() {
  const { status, handleSubmit } = useFormSubmission('inquiry');
  const [projectType, setProjectType] = useState('Residential');

  if (status === 'sent') {
    return (
      <FormSuccess title="Inquiry Received">
        Our concierge will be in touch shortly to discuss your vision.
      </FormSuccess>
    );
  }

  return (
    <form className="relative space-y-12" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="fullName" className={labelClass}>Full Name</label>
        <input id="fullName" name="fullName" type="text" autoComplete="name" maxLength={200} required className={inputClass} placeholder="Julian Vane" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
            title="Enter a full email address, like name@example.com"
            maxLength={200}
            required
            className={inputClass}
            placeholder="julian@example.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            pattern="(\D*\d){10,}.*"
            title="Include the area code, so there are at least 10 digits"
            maxLength={200}
            required
            className={inputClass}
            placeholder="(425) 555-0100"
          />
        </div>
      </div>
      <div role="group" aria-labelledby="projectType-label">
        <span id="projectType-label" className={labelClass}>Project Type</span>
        <div className="flex flex-wrap gap-4 mt-2">
          {['Residential', 'Commercial', 'Custom'].map((type) => (
            <button
              key={type}
              className={`px-6 py-3 font-label text-[10px] uppercase tracking-widest rounded-lg transition-colors ${projectType === type ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface hover:bg-stone-200'}`}
              type="button"
              aria-pressed={projectType === type}
              onClick={() => setProjectType(type)}
            >
              {type}
            </button>
          ))}
        </div>
        <input type="hidden" name="projectType" value={projectType} />
      </div>
      <div>
        <label htmlFor="vision" className={labelClass}>Your Vision</label>
        <textarea id="vision" name="vision" maxLength={3000} required className={inputClass} placeholder="Describe the atmosphere and materials..." rows={4}></textarea>
      </div>

      <Honeypot />

      <div className="pt-8 space-y-8">
        <FormNotice status={status} />
        <button
          className="w-full md:w-auto px-16 py-6 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.3em] hover:opacity-90 transition-all duration-400 flex items-center justify-center gap-4 rounded-lg disabled:opacity-60"
          type="submit"
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Sending…' : 'Submit Inquiry'}
          <span aria-hidden="true" className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>
    </form>
  );
}

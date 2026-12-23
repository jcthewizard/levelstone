'use client';

import { FormNotice, FormSuccess, Honeypot, useFormSubmission } from '../components/form';

// When you add a field here, add it to google-apps-script/Code.gs too, or it won't be saved.

const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas',
  'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
  'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
  'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island',
  'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming',
];

const CANADIAN_PROVINCES = [
  'Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Newfoundland and Labrador',
  'Northwest Territories', 'Nova Scotia', 'Nunavut', 'Ontario', 'Prince Edward Island', 'Quebec',
  'Saskatchewan', 'Yukon',
];

const TRADES = ['Concrete', 'Epoxy or coatings', 'Tile', 'General flooring', 'General contractor', 'Other'];
const EXPERIENCE = ['Under 2', '2 to 5', '6 to 10', 'Over 10'];
const SOURCES = ['World of Concrete', 'Instagram', 'Website', 'Referral', 'Other'];

const labelClass = 'block font-body text-sm font-medium text-on-surface';
const inputClass =
  'w-full bg-transparent border-0 border-b border-outline/80 py-3 px-0 font-body text-lg text-on-surface ' +
  'focus:ring-0 focus:outline-none focus:border-primary focus:shadow-[0_1px_0_0_var(--color-primary)] ' +
  'user-invalid:border-error transition-colors scroll-mt-40';

function Label({ htmlFor, required, children }) {
  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {children}
      {!required && <span className="font-normal text-on-surface-variant"> (optional)</span>}
    </label>
  );
}

function TextField({ label, name, required, hint, ...inputProps }) {
  return (
    <div>
      <Label htmlFor={name} required={required}>{label}</Label>
      <input
        id={name}
        name={name}
        type="text"
        required={required}
        maxLength={200}
        aria-describedby={hint && `${name}-hint`}
        className={inputClass}
        {...inputProps}
      />
      {hint && <p id={`${name}-hint`} className="mt-2 font-body text-sm text-on-surface-variant">{hint}</p>}
    </div>
  );
}

function SelectField({ label, name, required, options, children, ...selectProps }) {
  return (
    <div>
      <Label htmlFor={name} required={required}>{label}</Label>
      <div className="relative">
        <select
          id={name}
          name={name}
          required={required}
          defaultValue=""
          className={`${inputClass} appearance-none pr-8 cursor-pointer`}
          {...selectProps}
        >
          <option value="">Select</option>
          {children ?? options.map((option) => <option key={option}>{option}</option>)}
        </select>
        <span
          aria-hidden="true"
          className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant"
        >
          expand_more
        </span>
      </div>
    </div>
  );
}

export default function InterestForm() {
  const { status, handleSubmit } = useFormSubmission('installer');

  if (status === 'sent') {
    return (
      <FormSuccess title="Thank you.">
        You&rsquo;re on the interest list. We&rsquo;ll contact you when there&rsquo;s news about the program.
      </FormSuccess>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-9">
      <TextField label="Full name" name="fullName" autoComplete="name" required />
      <TextField label="Company name" name="company" autoComplete="organization" required />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
        title="Enter a full email address, like name@company.com"
        required
      />
      <TextField
        label="Phone"
        name="phone"
        type="tel"
        autoComplete="tel"
        pattern="(\D*\d){10,}.*"
        title="Include the area code, so there are at least 10 digits"
        required
      />
      <TextField label="City (where you’re based in)" name="city" autoComplete="address-level2" required />
      <SelectField label="State or province" name="region" autoComplete="address-level1" required>
        <optgroup label="United States">
          {US_STATES.map((state) => <option key={state}>{state}</option>)}
        </optgroup>
        <optgroup label="Canada">
          {CANADIAN_PROVINCES.map((province) => <option key={province}>{province}</option>)}
        </optgroup>
      </SelectField>
      <SelectField label="Main trade" name="trade" options={TRADES} required />
      <SelectField label="Years of experience" name="experience" options={EXPERIENCE} required />
      <TextField
        label="Contractor license or registration number"
        name="license"
        autoComplete="off"
        hint="Write ‘none’ if your state doesn’t require one."
        required
      />

      <fieldset>
        <legend className={labelClass}>Are you currently insured?</legend>
        <div className="flex gap-3 mt-3">
          {['Yes', 'No'].map((answer) => (
            <label key={answer} className="relative cursor-pointer">
              <input
                type="radio"
                name="insured"
                value={answer}
                required
                className="peer absolute inset-0 w-full h-full opacity-0 cursor-pointer scroll-mt-40"
              />
              <span className="block px-8 py-3 rounded-lg font-body text-base bg-surface-container-highest text-on-surface transition-colors hover:bg-stone-300/70 peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">
                {answer}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <TextField label="Number of people on your crew" name="crewSize" type="number" inputMode="numeric" min={1} max={9999} />
      {/* Not type="url", which would reject "mycompany.com" and Instagram handles. */}
      <TextField
        label="Website, Instagram or review page"
        name="link"
        inputMode="url"
        autoCapitalize="none"
        autoComplete="url"
        spellCheck={false}
      />
      <SelectField label="How did you hear about us?" name="source" options={SOURCES} />

      <div className="sm:col-span-2">
        <Label htmlFor="notes">Anything else we should know?</Label>
        <textarea id="notes" name="notes" rows={3} maxLength={3000} className={inputClass} />
      </div>

      <label className="sm:col-span-2 flex items-start gap-4 cursor-pointer font-body text-base leading-relaxed text-on-surface">
        <input type="checkbox" name="consent" value="Yes" required className="mt-1 size-5 shrink-0 accent-primary scroll-mt-40" />
        I agree that Levelstone may contact me by email or phone about the installer program.
      </label>

      <Honeypot />

      <div className="sm:col-span-2 space-y-6">
        <FormNotice status={status} />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full sm:w-auto px-6 sm:px-12 py-5 bg-primary text-on-primary font-label text-xs sm:text-sm uppercase tracking-[0.2em] rounded-lg hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Join the Interest List'}
        </button>
        <p className="font-body text-sm leading-relaxed text-on-surface-variant max-w-2xl">
          Joining is free. This is not an application and does not guarantee certification. We&rsquo;ll only use your
          details to contact you about the installer program.
        </p>
      </div>
    </form>
  );
}

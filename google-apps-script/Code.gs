/**
 * Receives the forms on levelstoneusa.com. Each entry is saved to a Google Sheet first, then
 * emailed to the team, then confirmed to the person who sent it. Setup steps are in README.md.
 */

const REPLY_TO = 'Sean@levelstoneusa.com';
const SIGN_OFF =
  'Questions? Reply to this email or call Sean Hansen at (425) 516-5542.\n\n' +
  'Levelstone\nhttps://levelstoneusa.com';

// `columns` maps each field name on the website to its column heading in the sheet.
// When you add a field to a form, add it here too.
const FORMS = {
  // app/installers/InterestForm.js
  installer: {
    tab: 'Installers',
    columns: {
      fullName: 'Full name',
      company: 'Company name',
      email: 'Email',
      phone: 'Phone',
      city: 'City',
      region: 'State or province',
      trade: 'Main trade',
      experience: 'Years of experience',
      license: 'License or registration number',
      insured: 'Currently insured',
      crewSize: 'Crew size',
      link: 'Website, Instagram or review page',
      source: 'Heard about us from',
      notes: 'Anything else',
      consent: 'Agreed to be contacted',
    },
    optional: ['crewSize', 'link', 'source', 'notes'],
    noticeSubject: (entry) => `New installer sign-up: ${entry.company} (${entry.city}, ${entry.region})`,
    confirmationSubject: "You're on the Levelstone installer interest list",
    confirmationBody:
      "Thank you. You're on the interest list. We'll contact you when there's news about the program.\n\n" +
      'This is not an application and does not guarantee certification.',
  },

  // app/inquiries/InquiryForm.js
  inquiry: {
    tab: 'Inquiries',
    columns: {
      fullName: 'Full name',
      email: 'Email',
      phone: 'Phone',
      projectType: 'Project type',
      vision: 'Vision',
    },
    optional: [],
    noticeSubject: (entry) => `New ${entry.projectType} Inquiry from ${entry.fullName}`,
    confirmationSubject: 'We received your Levelstone inquiry',
    confirmationBody: 'Thank you. We received your inquiry and will be in touch shortly to discuss your project.',
  },
};

const MIN_SECONDS_TO_FILL = 3;
const MAX_FIELD_LENGTH = 5000;
const MAX_EMAILED_ENTRIES_PER_HOUR = 100;
const SIX_HOURS = 21600; // The longest the script cache can remember something.

/** Run this once from the editor. Google asks for permission the first time. */
function setup() {
  const properties = PropertiesService.getScriptProperties();
  if (!properties.getProperty('NOTIFY_EMAILS')) {
    throw new Error('First add a script property named NOTIFY_EMAILS, under Project Settings > Script Properties.');
  }
  properties.setProperty('SHEET_ID', SpreadsheetApp.getActiveSpreadsheet().getId());
  Object.keys(FORMS).forEach((name) => openTab(FORMS[name]));
}

/** Opening the web app URL in a browser shows this, which is a quick check that it's live. */
function doGet() {
  return ContentService.createTextOutput('The Levelstone form service is running.');
}

function doPost(e) {
  try {
    const request = JSON.parse(e.postData.contents);
    const form = FORMS[request.form];
    const entry = {};
    Object.keys(form.columns).forEach((name) => {
      entry[name] = String(request.fields[name] || '').trim().slice(0, MAX_FIELD_LENGTH);
    });

    if (looksLikeSpam(request) || !isComplete(form, entry)) return respond({ ok: false });

    const emailsCell = save(form, entry);
    // The entry is safe from here on, so an email problem is noted in the sheet, not shown to the visitor.
    if (emailsCell) emailsCell.setValue(sendEmails(form, entry));
    return respond({ ok: true });
  } catch (error) {
    console.error(error);
    return respond({ ok: false });
  }
}

function respond(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}

/** `subject` is a hidden field that people never see. Bots tend to fill it in, or submit instantly. */
function looksLikeSpam(request) {
  return Boolean(request.fields.subject) || !(request.secondsOpen >= MIN_SECONDS_TO_FILL);
}

function isComplete(form, entry) {
  const filledIn = Object.keys(form.columns).every((name) => entry[name] || form.optional.includes(name));
  // No commas or semicolons, so nobody can use the confirmation to email a list of people.
  return filledIn && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(entry.email);
}

/** Adds a row and returns its "Emails" cell, or null if these exact answers were just saved. */
function save(form, entry) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const cache = CacheService.getScriptCache();
    const entryKey = hash(form.tab, JSON.stringify(entry));
    if (cache.get(entryKey)) return null; // Usually someone retrying on a weak signal.

    const { sheet, headings } = openTab(form);
    const row = { Submitted: new Date() };
    Object.keys(form.columns).forEach((name) => {
      // The apostrophe makes Sheets keep the text as typed: no formulas, no dropped zeros.
      row[form.columns[name]] = entry[name] && `'${entry[name]}`;
    });
    sheet.appendRow(headings.map((heading) => row[heading] || ''));
    SpreadsheetApp.flush();
    cache.put(entryKey, '1', SIX_HOURS);
    return sheet.getRange(sheet.getLastRow(), headings.indexOf('Emails') + 1);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Columns are found by heading, so the team can add, move or sort columns. If a heading was
 * renamed, it is added again at the end rather than losing that answer.
 */
function openTab(form) {
  const book = openBook();
  const sheet = book.getSheetByName(form.tab) || book.insertSheet(form.tab);
  const width = sheet.getLastColumn();
  const found = width ? sheet.getRange(1, 1, 1, width).getValues()[0] : [];
  const missing = ['Submitted', ...Object.values(form.columns), 'Emails'].filter((heading) => !found.includes(heading));

  if (missing.length) {
    const extraColumns = width + missing.length - sheet.getMaxColumns();
    if (extraColumns > 0) sheet.insertColumnsAfter(sheet.getMaxColumns(), extraColumns);
    sheet.getRange(1, width + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return { sheet, headings: found.concat(missing) };
}

function openBook() {
  return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
}

/** Emails the team and the sender, and returns a summary for the "Emails" column. */
function sendEmails(form, entry) {
  const cache = CacheService.getScriptCache();
  const hourKey = `emailed-${Math.floor(Date.now() / 3600000)}`;
  const emailedThisHour = Number(cache.get(hourKey)) || 0;
  if (emailedThisHour >= MAX_EMAILED_ENTRIES_PER_HOUR) return 'Not sent: too many entries this hour';
  cache.put(hourKey, String(emailedThisHour + 1), 3600);

  const notice = attempt('Notice', () => {
    const answers = Object.keys(form.columns).map((name) => `${form.columns[name]}: ${entry[name] || '-'}`);
    MailApp.sendEmail({
      to: PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAILS'),
      replyTo: entry.email,
      name: 'Levelstone website',
      subject: form.noticeSubject(entry).replace(/\s+/g, ' '),
      body: `${answers.join('\n')}\n\nReply to this email to answer them.\nAll entries: ${openBook().getUrl()}`,
    });
  });

  // One confirmation per address every six hours, so the form can't be used to flood someone's inbox.
  const confirmedKey = hash('confirmed', form.tab, entry.email.toLowerCase());
  if (cache.get(confirmedKey)) return `${notice}. Confirmation already sent to this address`;
  cache.put(confirmedKey, '1', SIX_HOURS);

  // Nothing the visitor typed goes in this email, so it can't carry someone else's message.
  const confirmation = attempt('Confirmation', () => {
    MailApp.sendEmail({
      to: entry.email,
      replyTo: REPLY_TO,
      name: 'Levelstone',
      subject: form.confirmationSubject,
      body: `Hello,\n\n${form.confirmationBody}\n\n${SIGN_OFF}`,
    });
  });
  return `${notice}. ${confirmation}`;
}

function attempt(label, send) {
  try {
    send();
    return `${label} sent`;
  } catch (error) {
    console.error(error);
    return `${label} FAILED (${error.message})`;
  }
}

function hash(...parts) {
  const digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    parts.join('|'),
    Utilities.Charset.UTF_8
  );
  return Utilities.base64Encode(digest);
}

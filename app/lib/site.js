// The Google Apps Script web app that saves form entries and sends the emails.
// Paste its URL between the quotes. Setup steps are in google-apps-script/README.md.
// It isn't a secret: every visitor's browser calls it. While it's empty, the forms open an email
// to CONTACT with the answers filled in, and the visitor sends it.
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';

export const CONTACT = {
  name: 'Sean Hansen',
  email: 'Sean@levelstoneusa.com',
  phone: '(425) 516-5542',
  phoneHref: 'tel:+14255165542',
};

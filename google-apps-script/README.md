# Website forms

The website is static files on GitHub Pages, so it can't save or email anything itself. Both forms
(`/installers` and `/inquiries`) send their entries to `Code.gs`, which runs inside a Google Sheet.
For each entry the script:

1. adds a row to the sheet, with the date and time
2. emails a notice to the team
3. emails a short confirmation to the person who filled out the form

## Set it up

Use a levelstoneusa.com Google account. The emails are sent from the account that owns the script, and
a Google Workspace account can email 1,500 people a day. A personal Gmail account can only email 100,
which is about 33 sign-ups.

1. Create a new Google Sheet, for example "Levelstone website forms".
2. In the sheet, open **Extensions > Apps Script**. Replace everything in the editor with the contents of
   `Code.gs`, then save.
3. Open **Project Settings** (the gear icon). Under **Script Properties**, add a property named
   `NOTIFY_EMAILS`. Its value is the addresses that should get a notice, separated by commas.
4. Back in the editor, choose `setup` in the toolbar and click **Run**. Google asks for permission to edit
   the sheet and send email. If it says the app isn't verified, that's because the script is your own: click
   **Advanced**, then **Go to (project name)**. When it finishes, the sheet has an "Installers" tab and an
   "Inquiries" tab.
5. Click **Deploy > New deployment**, choose the type **Web app**, and set:
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Copy the web app URL, which ends in `/exec`. Opening it in a private browser window should show "The
   Levelstone form service is running."
7. Paste the URL into `FORM_ENDPOINT` in `app/lib/site.js` and publish the site. Until then, both forms open
   an email to Sean with the answers filled in, and nothing is saved to the sheet.

Then send a test entry through each form, and check the sheet and all of the inboxes, spam folders included.

## Change it later

After you edit the script, open **Deploy > Manage deployments**, click the pencil, set the version to **New
version**, and click **Deploy**. That keeps the same URL. A *new* deployment would get a different one.

## In the sheet

You can add your own columns, move columns and sort rows. The script finds its columns by their headings, so
leave those as they are. The "Emails" column shows whether the notice and confirmation were sent.

The "Installers" tab holds personal details, so share the sheet only with people who need it.

# Quote and audit requests

Both forms validate answers and submit directly from the browser to Web3Forms.
This works with its free plan; server-side forwarding requires a paid plan.
Web3Forms emails requests to the recipient associated with the access key.
Its free plan currently includes 250 monthly submissions and 30 days of
submission history in the dashboard. Quotes and audits are prepared manually.

## Connect delivery and storage

1. Get an access key at https://web3forms.com/#start using the business email
   contact@lefondstudio.co.za. Complete verification and copy the key.
2. The website includes the public submission key supplied by the owner. To
   override it, copy .env.example to .env.local and set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY.
   Submission keys are public by design. Never use a private account or
   management API token in a NEXT_PUBLIC_ variable.
3. Optionally set NEXT_PUBLIC_WEB3FORMS_AUDIT_ACCESS_KEY for a separate audit
   form. Otherwise both types share the main key, with distinct email subjects.
4. Add the same variables in the Vercel project environment and redeploy.
   Public variables are embedded at build time. Restart the local dev server
   after changing .env.local. Remove old FORMSPREE_* variables if present.
5. Check Web3Forms spam settings and account limits. There is a hidden spam
   trap on the form. CAPTCHA needs its own browser integration before enabling it.
6. Submit a clearly labelled test request of each type. Confirm each dashboard
   record and email notification before opening forms to leads.

Success appears only after Web3Forms explicitly accepts a submission. Missing
configuration, rejected requests and provider failures show an error and keep
the visitor's answers. No requests are stored in temporary files on Vercel.
The content security policy allows connections to api.web3forms.com.
No paid-only autoresponder, webhook, file upload or Sheets integration is used.

## Clinic website check and newsletter opt-ins

The /clinic-check form sends a name and email with the subject "Le Fond: clinic
website check request". Its download button opens
/downloads/clinic-website-check.pdf. Add that file at
public/downloads/clinic-website-check.pdf before release.

If the visitor ticks the newsletter box, a second, separate entry is sent with
the subject "Le Fond: newsletter opt-in" and the consent wording they agreed to.
Without a tick, no newsletter entry exists. Only add people with an opt-in entry
to a mailing list. Set NEXT_PUBLIC_WEB3FORMS_NEWSLETTER_ACCESS_KEY to keep these
entries in their own Web3Forms form. An opt-in uses two monthly submissions.
Provider records expire, so copy opt-ins to your mailing tool and remove people
when they unsubscribe.

## Confirmed business details

Fond Labs PTY LTD operates Le Fond Studio at 3 Inglenook Place, South Africa.
The owner confirmed a 24-hour response time and six-month retention for
non-project enquiries, measured from the last contact.

The owner approved Web3Forms retention of 90 days (saved on 20 December 2026).
Regularly remove non-project email copies six months after last contact. Project and legally required records
may be retained longer. Changing provider retention may not update existing
records, which need a separate review. Dashboard visibility does not equal
retention. The owner should maintain the same policy in the email account.

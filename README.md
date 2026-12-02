# Think Pixel Tech Solution

The contact page uses Formspree for the callback popup and opens the visitor's email or WhatsApp app for detailed enquiries. No backend server is required.

## Setup

1. Publish the site files, including `site`, `assets`, `css`, and `js`, on a static HTTPS host.
2. Open `site/index.html` as the site entry point.
3. In Formspree, verify your account and set the form's target email to `thinkpixeltechsolution@gmail.com`. The form endpoint is configured in `site/contact.html`.
4. Submit a test enquiry from the deployed site and confirm it appears in Formspree and reaches the target inbox.

The callback popup sends only name, email, phone, WhatsApp number and message to Formspree, which uses the `email` field as the reply-to address. Formspree's limits, spam filtering, privacy terms and notification settings apply.

The detailed enquiry form prepares a message in the visitor's email or WhatsApp app; visitors must send it themselves. Email drafts omit the visitor's email address; WhatsApp drafts omit their phone number. The selected file cannot be transferred automatically: visitors must attach it manually in their chosen app. The phone selector assets are included locally for static hosting.

Formspree acceptance does not guarantee final email delivery. Do not publish any local `.env` file or API keys with the site.

To run the local form tests, install Node.js and run `node --test`.

On Vercel, `vercel.json` serves the homepage at `/` and redirects homepage links to the current pages under `/site`. Add corresponding redirects when adding or renaming pages.

All service categories are available through the shared navigation and service listings. The shared footer links to the sitemap; update the shared menu and `site/sitemap.html` when changing the offerings.

# Royal Premium V8
Upload all files and assets to GitHub Pages root. Keep V7 backup.
SEO: sitemap.xml can be submitted in Search Console after ownership verification.
Form: create and verify a Formspree form with your private recipient, then put its public https://formspree.io/f/... endpoint in streamer-data.json. Until configured, form explicitly reports unavailable. No email address is published.
Data: streamer-data.json accepts verified stats, schedule, videos (id/title), live boolean, liveUrl and updatedAt ISO timestamp. Live status expires after 10 minutes. Automatic provider collection requires a separate authenticated backend or scheduled integration; no API credentials should be committed. Analytics and Search Console require account setup. No invented counts.

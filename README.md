# Jhansi & Ramesh — Wedding Invitation

Wedding invitation website for Jhansi Devi Mallisetty and Ramesh Babu Palnati (18 December 2026), built with Next.js and deployed on Vercel.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

- Page content (names, parents, events, dates, map links) lives in `INVITATION_DATA` at the top of `app/page.js`.
- Images, videos and music are in `public/`.
- The RSVP form posts to a Google Form; its URL and `entry.*` field ids are in the form in `app/page.js`.

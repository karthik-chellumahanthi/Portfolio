# Chellumahanthi Karthik · Portfolio

A React, TypeScript and Vite portfolio for mobile, full-stack web and AI development.

## Development

1. Install Node.js and run `npm ci`.
2. Optionally set `VITE_FORMSPREE_ENDPOINT` in `.env` to enable the contact form. Direct email, phone and social links work without it.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run lint` and `npm run build` before deploying. The production site is in `dist/`.

## Content

- Edit `src/data.ts` to update links, features, technology summaries and the Student Notes download milestone.
- Replace the PDF in `public/` to update the résumé. All files in this folder are public on deployment.
- Update education, experience and skills in `src/components/Background.tsx`.

## Interactive previews

- Student Notes includes searchable samples, a simulated offline reader, daily attendance, a 75% attendance calculator, SGPA, CGPA, percentage conversion and a scientific calculator. The preview resets when the dialog closes.
- CodeMentor AI shows how Python and Java handle division, with a before-and-after comparison for three test cases. The scored quiz uses built-in questions. Both work without a model or API key.
- Hostel Management System lets visitors submit a sample request, update it as an admin and view a resident notification. Sample fee statements and requests stay separate from the team application.
- TypeNova runs a 15-second typing test in the browser. It never posts scores to the live site.

Project covers are illustrations. Edit the preview components in `src/components/` independently of the standalone projects.

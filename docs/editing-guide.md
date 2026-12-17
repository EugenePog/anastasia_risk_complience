# Editing the site

## Add a blog article
1. Open the editor: `https://yourdomain.com/keystatic` (sign in with GitHub), or run `npm run cms` and open <http://127.0.0.1:4321/keystatic>.
2. Choose **Blog articles → Add**.
3. Fill in the title, date, topic and a one-sentence takeaway of 20 to 200 characters.
4. For a LinkedIn article, paste its link. For an article on this site, leave the link empty and write the text.
5. Untick **Draft** and save.

Online, saving publishes the change in a few minutes. With `npm run cms`, the change is a file on the computer and goes live once it is merged into `main`.

If an article has neither a link nor any text, the site refuses to publish and the previous version stays online.

Case studies, talks and professional experience are edited the same way. The other homepage text is in `src/pages/index.astro`.

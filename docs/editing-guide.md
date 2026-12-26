# Editing the site

## Add an article
1. Open the editor: `https://yourdomain.com/keystatic` (sign in with GitHub), or run `npm run cms` and open <http://127.0.0.1:4321/keystatic>.
2. Choose **Insights articles → Add**.
3. Fill in the title, publication date, topic and a one-sentence takeaway of 20 to 200 characters.
4. Paste the full text. For an article first published on LinkedIn, keep its original date and add its link; the page credits it.
5. If you like, choose a related case and a cover image.
6. Untick **Draft** and save.

Online, saving publishes the change in a few minutes. With `npm run cms`, the change is a file on the computer and goes live once it is merged into `main`.

An article without text stops the publishing, and the previous version stays online.

## Change other content
| In the editor | Where it shows |
|---|---|
| Case studies | Homepage, Leadership & Impact, and the page of each case |
| Strategic initiatives | Leadership & Impact. To link a card, choose its case and the section of that case |
| Expertise | Homepage (short) and Expertise |
| Speaking topics | Speaking |
| Career timeline | About |

Years of experience, the homepage metrics and the menu are in `src/config/site.ts`. Other page text is in `src/pages`.

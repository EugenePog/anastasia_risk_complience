// Approved public files. Each link appears once its file exists in src/assets/downloads:
// executive-cv.pdf (About) and speaker-kit.zip or speaker-kit.pdf (Speaking).
const files = import.meta.glob<string>('../assets/downloads/*.{pdf,zip}', { eager: true, query: '?url', import: 'default' });
const find = (name: string) => Object.entries(files).find(([path]) => path.includes(`/${name}.`))?.[1];

export const cv = find('executive-cv');
export const speakerKit = find('speaker-kit');

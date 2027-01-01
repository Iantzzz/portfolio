import { getCollection } from 'astro:content';
import { getProject, type ProjectSlug } from './projects';

// Satu sumber untuk kedua arah. Slug salah menghentikan build; draft tidak ditautkan.
const references: { project: ProjectSlug; note: string; anchor?: string }[] = [
  { project: 'assetcare', note: 'multi-tenant-tanpa-bocor' },
  { project: 'assetcare', note: 'state-machine-work-order' },
  { project: 'roudlotul-quran', note: 'situs-tanpa-javascript' },
  { project: 'yolo11-vision', note: 'opencv-5-yolo11', anchor: 'optimasi-yang-diukur' },
];

export async function publishedReferences() {
  const notes = await getCollection('catatan');
  return references.flatMap(({ project, note, anchor }) => {
    const item = getProject(project);
    const entry = notes.find((n) => n.id === note);
    if (!entry) throw new Error(`Catatan tidak ditemukan: ${note} (${project})`);
    if (entry.data.draft) return [];
    const path = `/catatan/${entry.id}/`;
    return [{ project: item, note: entry, href: anchor ? `${path}#${anchor}` : path, anchor }];
  });
}

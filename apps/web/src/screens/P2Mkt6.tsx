import type { Template } from '@/components/TemplateCard';
import { TemplateGalleryPage } from '@/templates/TemplateGalleryPage';

const TEMPLATES: Template[] = [
  { name: 'Communiqué', w: 120, h: 160 },
  { name: 'Dossier de presse', w: 120, h: 160 },
  { name: 'Pitch deck', w: 250, h: 141 },
  { name: 'Kit de lancement', w: 150, h: 150 },
];

export default function P2Mkt6() {
  return <TemplateGalleryPage family="P2Mkt6" templates={TEMPLATES} downloadLabelled />;
}

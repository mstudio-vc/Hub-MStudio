import type { Template } from '@/components/TemplateCard';
import { TemplateGalleryPage } from '@/templates/TemplateGalleryPage';

const TEMPLATES: Template[] = [
  { name: 'Étiquette', w: 160, h: 110 },
  { name: 'Sac kraft', w: 130, h: 150 },
  { name: 'Enseigne', w: 250, h: 62 },
  { name: 'PLV comptoir', w: 120, h: 150 },
];

export default function P2Mkt4() {
  return <TemplateGalleryPage family="P2Mkt4" templates={TEMPLATES} downloadLabelled />;
}

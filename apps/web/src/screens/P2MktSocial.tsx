import type { Template } from '@/components/TemplateCard';
import { TemplateGalleryPage } from '@/templates/TemplateGalleryPage';

const TEMPLATES: Template[] = [
  { name: 'Post carré', w: 150, h: 150 },
  { name: 'Story', w: 100, h: 178 },
  { name: 'Carrousel', w: 120, h: 150 },
  { name: 'Couverture LinkedIn', w: 250, h: 62 },
  { name: 'Avatar', w: 110, h: 110 },
];

export default function P2MktSocial() {
  return <TemplateGalleryPage family="P2MktSocial" templates={TEMPLATES} />;
}

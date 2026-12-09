import type { Template } from '@/components/TemplateCard';
import { TemplateGalleryPage } from '@/templates/TemplateGalleryPage';

const TEMPLATES: Template[] = [
  { name: 'Badge', w: 110, h: 150 },
  { name: 'Invitation', w: 130, h: 170 },
  { name: 'Roll-up', w: 70, h: 165 },
  { name: 'T-shirt', w: 150, h: 150 },
  { name: 'Casquette', w: 150, h: 110 },
];

export default function P2Mkt5() {
  return <TemplateGalleryPage family="P2Mkt5" templates={TEMPLATES} downloadLabelled />;
}

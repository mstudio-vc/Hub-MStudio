import type { Template } from '@/components/TemplateCard';
import { TemplateGalleryPage } from '@/templates/TemplateGalleryPage';

const TEMPLATES: Template[] = [
  { name: 'Flyer A5', w: 120, h: 170 },
  { name: 'Affiche A3', w: 120, h: 170 },
  { name: 'Kakemono 85×200', w: 70, h: 165 },
  { name: 'Brochure', w: 120, h: 160 },
  { name: 'Carte de visite', w: 200, h: 115 },
];

export default function P2MktPrint() {
  return <TemplateGalleryPage family="P2MktPrint" templates={TEMPLATES} downloadLabelled />;
}

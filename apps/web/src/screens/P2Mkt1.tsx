import type { Template } from '@/components/TemplateCard';
import { TemplateGalleryPage } from '@/templates/TemplateGalleryPage';

const TEMPLATES: Template[] = [
  { name: 'Bannière 728×90', w: 250, h: 34 },
  { name: 'Rectangle 300×250', w: 150, h: 125 },
  { name: 'Annonce Meta', w: 150, h: 150 },
  { name: 'Annonce Story', w: 100, h: 178 },
];

export default function P2Mkt1() {
  return <TemplateGalleryPage family="P2Mkt1" templates={TEMPLATES} />;
}

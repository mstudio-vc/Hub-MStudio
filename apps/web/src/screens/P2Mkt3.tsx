import type { Template } from '@/components/TemplateCard';
import { TemplateGalleryPage } from '@/templates/TemplateGalleryPage';

const TEMPLATES: Template[] = [
  { name: 'Intro 16:9', w: 250, h: 141 },
  { name: 'Story animée', w: 100, h: 178 },
  { name: 'Sous-titres', w: 250, h: 56 },
];

export default function P2Mkt3() {
  return <TemplateGalleryPage family="P2Mkt3" templates={TEMPLATES} />;
}

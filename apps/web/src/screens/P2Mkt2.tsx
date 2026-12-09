import type { Template } from '@/components/TemplateCard';
import { TemplateGalleryPage } from '@/templates/TemplateGalleryPage';

const TEMPLATES: Template[] = [
  { name: 'Newsletter', w: 130, h: 170 },
  { name: 'E-mail de bienvenue', w: 130, h: 170 },
  { name: 'Signature', w: 250, h: 56 },
];

export default function P2Mkt2() {
  return <TemplateGalleryPage family="P2Mkt2" templates={TEMPLATES} />;
}

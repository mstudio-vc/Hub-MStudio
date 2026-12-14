import { APP_SCREENS, AppPhone } from '@/components/Device';
import { AppDetailPage } from '@/templates/AppDetailPage';

export default function P2App() {
  return (
    <AppDetailPage kind="mobile">
      {(brand) => APP_SCREENS.map((s) => <AppPhone key={s.name} brand={brand} name={s.name} tall={s.tall} />)}
    </AppDetailPage>
  );
}

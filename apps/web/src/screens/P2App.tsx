import { AppPhone, TAJIRI_APP_SCREENS } from '@/components/Device';
import { AppDetailPage } from '@/templates/AppDetailPage';

export default function P2App() {
  return (
    <AppDetailPage title="Application mobile" claudeUrl="https://claude.ai/artifact/4yMDFghy76v9AQsKKdWByM">
      {TAJIRI_APP_SCREENS.map((s) => <AppPhone key={s.name} name={s.name} tall={s.tall} />)}
    </AppDetailPage>
  );
}

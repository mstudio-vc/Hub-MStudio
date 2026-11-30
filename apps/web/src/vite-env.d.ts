/// <reference types="vite/client" />
import 'react';

// Autorise les variables CSS (ex. { '--i': 2 }) dans les styles inline.
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}

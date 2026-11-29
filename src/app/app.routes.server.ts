import { RenderMode, ServerRoute } from '@angular/ssr';

// Authentication is stored in browser storage, so protected pages use CSR.
// Public pages are rendered per request; event IDs are not known at build time.
export const serverRoutes: ServerRoute[] = [
  { path: 'auth', renderMode: RenderMode.Client },
  { path: 'auth/**', renderMode: RenderMode.Client },
  { path: 'admin/**', renderMode: RenderMode.Client },
  { path: 'organizer', renderMode: RenderMode.Client },
  { path: 'organizer/**', renderMode: RenderMode.Client },
  { path: 'profile', renderMode: RenderMode.Client },
  { path: 'profile/**', renderMode: RenderMode.Client },
  { path: 'about', renderMode: RenderMode.Client },
  { path: 'about/**', renderMode: RenderMode.Client },
  { path: 'reservation', renderMode: RenderMode.Client },
  { path: 'reservation/**', renderMode: RenderMode.Client },
  { path: 'payment-result', renderMode: RenderMode.Client },
  { path: 'event-detail/:id/zone-select', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Server },
];

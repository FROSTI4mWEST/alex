export type RoutePath = '/' | '/shop' | '/story' | '/contact';

export const ROUTES: { path: RoutePath; label: string }[] = [
  { path: '/', label: 'Home' },
  { path: '/shop', label: 'Shop' },
  { path: '/story', label: 'Story' },
  { path: '/contact', label: 'Contact' },
];

export function parseRouteFromHash(hash: string): RoutePath {
  const cleaned = hash.replace(/^#/, '').split('?')[0].replace(/\/+$/, '') || '/';
  if (cleaned === '/shop' || cleaned === 'shop') return '/shop';
  if (cleaned === '/story' || cleaned === 'story') return '/story';
  if (cleaned === '/contact' || cleaned === 'contact') return '/contact';
  return '/';
}

export function routeToHash(path: RoutePath): string {
  return path === '/' ? '#/' : `#${path}`;
}

export function validateContactForm(input: {
  name: string;
  contact: string;
  message: string;
}): { name?: string; contact?: string; message?: string } {
  const errors: { name?: string; contact?: string; message?: string } = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Enter your name.';
  }
  if (input.contact.trim().length < 5) {
    errors.contact = 'Enter a phone number or email.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Write a short message (at least 10 characters).';
  }
  return errors;
}

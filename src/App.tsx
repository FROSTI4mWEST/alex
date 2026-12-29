import { useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { BlendId, JarSizeLabel } from './data/catalog';
import {
  BagItem,
  CheckoutFormInput,
  OrderReceipt,
  addItemToBag,
  computeBagSummary,
  createOrderReceipt,
  loadBagFromStorage,
  saveBagToStorage,
  updateItemQuantity,
} from './utils/bag';
import { RoutePath, parseRouteFromHash, routeToHash } from './utils/router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BagDrawer } from './components/BagDrawer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { StoryPage } from './pages/StoryPage';
import { ContactPage } from './pages/ContactPage';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [route, setRoute] = useState<RoutePath>(() =>
    parseRouteFromHash(window.location.hash)
  );
  const [blend, setBlend] = useState<BlendId>('original');
  const [size, setSize] = useState<JarSizeLabel>('225 g');
  const [bag, setBag] = useState<BagItem[]>(() => loadBagFromStorage());
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [orderSeq, setOrderSeq] = useState<number>(1042);

  const bagSummary = useMemo(() => computeBagSummary(bag), [bag]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    saveBagToStorage(bag);
  }, [bag]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash(window.location.hash);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    const lenisTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(lenisTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(lenisTicker);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const navigate = (path: RoutePath) => {
    const targetHash = routeToHash(path);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(path);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleAddToBag = () => {
    setReceipt(null);
    setBag((prev) => addItemToBag(prev, blend, size));
    setDrawerOpen(true);
  };

  const handleUpdateQty = (idx: number, delta: number) => {
    setBag((prev) => updateItemQuantity(prev, idx, delta));
  };

  const handleCompleteOrder = (input: CheckoutFormInput) => {
    const newReceipt = createOrderReceipt(bag, input, orderSeq);
    setOrderSeq((n) => n + 1);
    setReceipt(newReceipt);
    setBag([]);
  };

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      <Header
        route={route}
        theme={theme}
        totalQty={bagSummary.totalQty}
        onNavigate={navigate}
        onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        onOpenBag={() => setDrawerOpen(true)}
      />

      <main>
        {route === '/' && (
          <HomePage
            theme={theme}
            blend={blend}
            onSelectBlend={setBlend}
            onNavigate={navigate}
          />
        )}
        {route === '/shop' && (
          <ShopPage
            theme={theme}
            blend={blend}
            size={size}
            onSelectBlend={setBlend}
            onSelectSize={setSize}
            onAddToBag={handleAddToBag}
          />
        )}
        {route === '/story' && <StoryPage onNavigate={navigate} />}
        {route === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />

      <BagDrawer
        open={drawerOpen}
        theme={theme}
        bag={bag}
        summary={bagSummary}
        receipt={receipt}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onCompleteOrder={handleCompleteOrder}
        onResetReceipt={() => setReceipt(null)}
      />
    </>
  );
}

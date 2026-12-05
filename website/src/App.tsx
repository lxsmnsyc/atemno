import { type JSX, Loading } from '@solidjs/web';
import { onSettled } from 'solid-js';
import Drawer from './components/Drawer';
import Footer from './components/Footer';
import Header from './components/Header';
import Search from './components/Search';
import onCodeTabClick, { placeCodeTabThumbs } from './lib/code-tabs';
import onCopyClick from './lib/copy';
import { onPackageManagerClick } from './lib/package-manager';
import { placeThumbs, watchThumbs } from './lib/thumb';
import Router from './router';
import './styles.css';

/** Moves every thumb to its selected pill once the click or key has been handled. */
function onSelectionChange(): void {
  requestAnimationFrame(() => {
    placeThumbs();
    placeCodeTabThumbs();
  });
}

export default function App(props: {
  /** The page to render on the server. The browser reads its own location. */
  url?: string;
}): JSX.Element {
  onSettled(() => {
    document.addEventListener('click', onCopyClick);
    document.addEventListener('click', onCodeTabClick);
    document.addEventListener('click', onPackageManagerClick);
    document.addEventListener('click', onSelectionChange);
    document.addEventListener('keyup', onSelectionChange);
    placeThumbs();
    placeCodeTabThumbs();
    const stopThumbs = watchThumbs();
    return () => {
      document.removeEventListener('click', onCopyClick);
      document.removeEventListener('click', onCodeTabClick);
      document.removeEventListener('click', onPackageManagerClick);
      document.removeEventListener('click', onSelectionChange);
      document.removeEventListener('keyup', onSelectionChange);
      stopThumbs();
    };
  });

  return (
    <Router url={props.url}>
      {route => (
        <>
          <a class="skip" href="#main">
            Skip to content
          </a>
          <Header />
          {/* Pages load on demand. The boundary keeps the header and footer in
              place while only the page area waits. */}
          <main id="main" tabindex="-1">
            <Loading fallback={<div class="page-loading" />}>
              {route.children}
            </Loading>
          </main>
          <Footer />
          <Search />
          <Drawer />
        </>
      )}
    </Router>
  );
}

import { type ReactNode, useEffect } from 'react';
import { ErrorBoundary } from '@/components/error-boundary';
import NotFound from '@/pages/not-found';
import Home from '@/pages/home';
import Designer from '@/pages/designer';
import ProductPage from '@/pages/product';
import { ComingSoon } from '@/pages/coming-soon';
import { Layout } from '@/components/folio/layout';
import { getBrand } from '@/data/brands';
import { getProduct } from '@/data/products';
import { BagProvider } from '@/lib/bag';
import { ProductDragProvider } from '@/components/fitting/product-drag';
import BagPage from '@/pages/bag';
import { Redirect, Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

function Router() {
  return (
    <Layout>
      <RoutedErrorBoundary>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/shop">{() => <ComingSoon section="shop" />}</Route>
          <Route path="/designers">{() => <ComingSoon section="designers" />}</Route>
          <Route path="/designers/:id" component={Designer} />
          <Route path="/designers/:id/:productId" component={ProductPage} />
          <Route path="/styling-room"><Redirect to="/bag" replace /></Route>
          <Route path="/bag" component={BagPage} />
          <Route path="/account">{() => <ComingSoon section="account" />}</Route>
          <Route component={NotFound} />
        </Switch>
      </RoutedErrorBoundary>
    </Layout>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function ScrollTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const titles: Record<string, string> = {
      '/': 'Independent Fashion',
      '/shop': 'Shop — Coming soon',
      '/designers': 'Designers — Coming soon',
      '/bag': 'Bag',
      '/account': 'Account — Coming soon',
    };
    const [, root, brandId = '', productId] = location.split('/');
    const brand = root === 'designers' ? getBrand(brandId) : undefined;
    const product = brand && productId ? getProduct(brand.id, productId) : undefined;
    const pageName = product ? `${brand?.name}, ${product.name}` : productId ? undefined : brand?.name;
    const name = titles[location] ?? pageName ?? 'Page not found';
    const title = `FOLIO — ${name}`;
    const description = location === '/'
      ? 'An independent fashion magazine and boutique. Discover four fictional designers through original editorial art.'
      : `${name}. FOLIO is an independent fashion editorial project. Commerce and accounts are not available yet.`;
    document.title = title;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector)?.setAttribute('content', description);
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(selector)?.setAttribute('content', title);
    }
  }, [location]);
  return null;
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <ScrollTop />
      <BagProvider>
        <ProductDragProvider>
          <Router />
        </ProductDragProvider>
      </BagProvider>
    </WouterRouter>
  );
}

export default App;

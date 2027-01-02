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
import { useI18n } from '@/lib/i18n';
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

function PageMeta() {
  const [location] = useLocation();
  const { t, pick } = useI18n();
  useEffect(() => { window.scrollTo(0, 0); }, [location]);
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': t.homeTitle,
      '/shop': `${t.nav.shop} — ${t.comingSoon}`,
      '/designers': `${t.nav.designers} — ${t.comingSoon}`,
      '/bag': t.bag,
      '/account': `${t.nav.account} — ${t.comingSoon}`,
    };
    const [, root, brandId = '', productId] = location.split('/');
    const brand = root === 'designers' ? getBrand(brandId) : undefined;
    const product = brand && productId ? getProduct(brand.id, productId) : undefined;
    const pageName = product ? `${brand?.name}, ${pick(product.name)}` : productId ? undefined : brand?.name;
    const name = titles[location] ?? pageName ?? t.notFoundTitle;
    const title = `FOLIO — ${name}`;
    const description = location === '/' ? t.homeDescription : t.pageDescription(name);
    document.title = title;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector)?.setAttribute('content', description);
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(selector)?.setAttribute('content', title);
    }
  }, [location, t, pick]);
  return null;
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <PageMeta />
      <BagProvider>
        <ProductDragProvider>
          <Router />
        </ProductDragProvider>
      </BagProvider>
    </WouterRouter>
  );
}

export default App;

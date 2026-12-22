import { useEffect, useState } from 'react';
import { products } from '../data/products';
import type { ProductId } from '../data/products';

export type Route =
  | { name: 'home' }
  | { name: 'products' }
  | { name: 'product'; id: ProductId }
  | { name: 'about' }
  | { name: 'contact' }
  | { name: 'not-found' };

const productIds = new Set<string>(products.map((product) => product.id));

export function parseRoute(hash: string): Route {
  const path = hash.replace(/^#/, '').replace(/^\/+|\/+$/g, '');

  if (!path) {
    return { name: 'home' };
  }

  const [section, id, ...rest] = path.split('/');

  if (section === 'products') {
    if (!id && rest.length === 0) {
      return { name: 'products' };
    }
    if (rest.length === 0 && id && productIds.has(id)) {
      return { name: 'product', id: id as ProductId };
    }
    return { name: 'not-found' };
  }

  if (!id && rest.length === 0 && section === 'about') {
    return { name: 'about' };
  }

  if (!id && rest.length === 0 && section === 'contact') {
    return { name: 'contact' };
  }

  return { name: 'not-found' };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}

export function productHref(id: ProductId): string {
  return `#/products/${id}`;
}

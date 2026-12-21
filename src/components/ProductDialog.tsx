import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { ArrowUpRight, Check, Github, X } from 'lucide-react';
import type { Product } from '../data/products';
import { asset } from '../lib/asset';
import { ProductVisual } from './ProductVisual';

const CLOSE_DURATION_MS = 180;

interface ProductDialogProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDialog({ product, onClose }: ProductDialogProps) {
  const [shownProduct, setShownProduct] = useState<Product | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (product) {
      setShownProduct(product);
      setIsClosing(false);
    }
  }, [product]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!shownProduct || !product || !dialog || dialog.open) {
      return;
    }
    dialog.showModal();
  }, [shownProduct, product]);

  useEffect(() => {
    if (!shownProduct || !product) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [shownProduct, product]);

  useEffect(
    () => () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    },
    [],
  );

  const requestClose = useCallback(() => {
    if (isClosing) {
      return;
    }
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReducedMotion ? 0 : CLOSE_DURATION_MS;

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      dialogRef.current?.close();
      setIsClosing(false);
      onClose();
    }, delay);
  }, [isClosing, onClose]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      requestClose();
    }
  };

  if (!shownProduct) {
    return null;
  }

  const activeProduct = product ?? shownProduct;
  const dialogStyle = {
    '--accent': activeProduct.accent,
    '--accent-rgb': activeProduct.accentRgb,
  } as CSSProperties;

  return (
    <dialog
      ref={dialogRef}
      className={`product-dialog${isClosing ? ' is-closing' : ''}`}
      style={dialogStyle}
      aria-labelledby="product-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="dialog-shell">
        <button
          type="button"
          className="dialog-close"
          onClick={requestClose}
          aria-label="Close product details"
        >
          <X size={18} />
        </button>

        <div className="dialog-visual">
          <div className="dialog-visual-meta">
            <span className="dialog-index">{activeProduct.index} / 07</span>
            <span className="dialog-category">{activeProduct.category}</span>
          </div>
          <div className="dialog-visual-stage">
            <ProductVisual id={activeProduct.id} />
          </div>
          <div className="dialog-stack">
            <span className="mini-label">Built with</span>
            <ul>
              {activeProduct.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="dialog-content">
          <div className="dialog-title-row">
            <span className={`product-logo product-logo--${activeProduct.id}`}>
              <img src={asset(activeProduct.logo)} alt={activeProduct.logoAlt} />
            </span>
            <div>
              <span className="mini-label">{activeProduct.category}</span>
              <h2 id="product-dialog-title">{activeProduct.name}</h2>
            </div>
          </div>

          <p className="dialog-tagline">{activeProduct.tagline}</p>
          <p className="dialog-description">{activeProduct.description}</p>

          <div className="dialog-highlights">
            <span className="mini-label">What&apos;s inside</span>
            <ul>
              {activeProduct.highlights.map((highlight) => (
                <li key={highlight}>
                  <span>
                    <Check size={13} strokeWidth={2.6} />
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="dialog-actions">
            <a
              className="button button--primary"
              href={activeProduct.repo}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Github size={18} />
              View source
              <ArrowUpRight size={16} />
            </a>
            <button type="button" className="button button--ghost" onClick={requestClose}>
              Back to products
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

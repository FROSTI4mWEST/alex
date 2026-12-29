import { useState, FormEvent } from 'react';
import {
  BLEND_META,
  FREE_SHIPPING_THRESHOLD,
  formatCurrency,
} from '../data/catalog';
import { PRODUCT_IMAGES } from '../data/media';
import {
  BagItem,
  BagSummary,
  CheckoutFormInput,
  CheckoutValidationErrors,
  OrderReceipt,
  validateCheckoutForm,
} from '../utils/bag';

interface BagDrawerProps {
  open: boolean;
  theme: 'light' | 'dark';
  bag: BagItem[];
  summary: BagSummary;
  receipt: OrderReceipt | null;
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onCompleteOrder: (input: CheckoutFormInput) => void;
  onResetReceipt: () => void;
}

export function BagDrawer({
  open,
  theme,
  bag,
  summary,
  receipt,
  onClose,
  onUpdateQty,
  onCompleteOrder,
  onResetReceipt,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout'>('bag');
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});

  const handleClose = () => {
    if (receipt) {
      onResetReceipt();
      setStep('bag');
    } else if (bag.length === 0) {
      setStep('bag');
    }
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const input: CheckoutFormInput = { fullName, address, phone };
    const nextErrors = validateCheckoutForm(input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onCompleteOrder(input);
    setFullName('');
    setAddress('');
    setPhone('');
    setErrors({});
    setStep('bag');
  };

  const hasItems = bag.length > 0;

  return (
    <>
      <div
        className="drawer-backdrop"
        id="drawer-backdrop"
        hidden={!open}
        onClick={handleClose}
      />
      <aside
        className="bag-drawer"
        id="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        hidden={!open}
      >
        <div className="drawer-header">
          <h2 id="drawer-title" className="drawer-title">
            {receipt ? 'Order Confirmed' : step === 'checkout' ? 'Delivery Details' : 'Bag'}
          </h2>
          <button
            type="button"
            className="icon-btn"
            id="drawer-close"
            aria-label="Close bag"
            onClick={handleClose}
          >
            <svg width="19" height="19" viewBox="0 0 256 256" fill="none" aria-hidden="true">
              <line
                x1="200"
                y1="56"
                x2="56"
                y2="200"
                stroke="currentColor"
                strokeWidth="20"
                strokeLinecap="round"
              />
              <line
                x1="200"
                y1="200"
                x2="56"
                y2="56"
                stroke="currentColor"
                strokeWidth="20"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="drawer-body" id="drawer-body">
          {receipt ? (
            <div className="receipt-view" id="order-receipt">
              <div className="receipt-head">
                <span className="receipt-number">Order {receipt.orderNumber}</span>
                <p className="receipt-copy">
                  Thank you, {receipt.customerName}. Your order will be delivered to {receipt.address}.
                </p>
              </div>

              <div className="receipt-lines">
                {receipt.items.map((item) => (
                  <div key={`${item.blend}-${item.size}`} className="receipt-line">
                    <span>
                      {item.qty} × Alex Shito · {BLEND_META[item.blend].name} ({item.size})
                    </span>
                    <span className="tabular">{formatCurrency(item.price * item.qty)}</span>
                  </div>
                ))}
                <div className="receipt-line receipt-sub">
                  <span>Shipping</span>
                  <span className="tabular">
                    {receipt.shipping === 0 ? 'Free' : formatCurrency(receipt.shipping)}
                  </span>
                </div>
                <div className="receipt-line receipt-total">
                  <span>Total</span>
                  <span className="tabular">{formatCurrency(receipt.total)}</span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={handleClose}
              >
                Done
              </button>
            </div>
          ) : !hasItems ? (
            <div className="drawer-empty" id="drawer-empty">
              <p>Your bag is empty.</p>
              <a
                href="#/shop"
                className="btn btn-primary btn-sm"
                id="drawer-empty-cta"
                onClick={handleClose}
              >
                Shop Shito
              </a>
            </div>
          ) : step === 'checkout' ? (
            <form
              id="checkout-form"
              className="checkout-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="field-group">
                <label htmlFor="checkout-name" className="field-label">
                  Full name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  className="field-input"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  placeholder="Ama Mensah"
                  autoComplete="name"
                />
                {errors.fullName && (
                  <span className="field-error" role="alert">
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="checkout-phone" className="field-label">
                  Phone number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  className="field-input"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="+233 24 555 0198"
                  autoComplete="tel"
                />
                {errors.phone && (
                  <span className="field-error" role="alert">
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="checkout-address" className="field-label">
                  Delivery address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  className="field-input"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                  }}
                  placeholder="14 Oxford Street, Accra"
                  autoComplete="street-address"
                />
                {errors.address && (
                  <span className="field-error" role="alert">
                    {errors.address}
                  </span>
                )}
              </div>

              <p className="checkout-note">
                Pay on delivery or mobile money confirmation upon dispatch.
              </p>

              <div className="checkout-actions">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setStep('bag')}
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="btn btn-primary checkout-submit"
                  id="place-order-btn"
                >
                  Place Order · {formatCurrency(summary.total)}
                </button>
              </div>
            </form>
          ) : (
            <div className="drawer-items" id="drawer-items">
              <p className="shipping-note">
                {summary.remainingForFreeShipping > 0
                  ? `Add ${formatCurrency(summary.remainingForFreeShipping)} more for free shipping (orders ${formatCurrency(FREE_SHIPPING_THRESHOLD)}+).`
                  : 'Free shipping unlocked on this order.'}
              </p>

              {bag.map((item, idx) => {
                const meta = BLEND_META[item.blend];
                return (
                  <div key={`${item.blend}-${item.size}`} className="bag-item">
                    <div className="bag-thumb-frame">
                      <img
                        src={PRODUCT_IMAGES.heroJar}
                        alt={`Alex Shito ${meta.name} jar`}
                        className="bag-item-thumb"
                        referrerPolicy="no-referrer"
                        style={{
                          filter: theme === 'dark' ? meta.imageFilterDark : meta.imageFilterLight,
                        }}
                      />
                    </div>
                    <div className="bag-item-info">
                      <div className="bag-item-name">Alex Shito · {meta.name}</div>
                      <div className="bag-item-meta">
                        {item.size} · {formatCurrency(item.price)} each
                      </div>
                      <div className="bag-qty-row">
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Decrease quantity for ${meta.name} ${item.size}`}
                          onClick={() => onUpdateQty(idx, -1)}
                        >
                          −
                        </button>
                        <span className="bag-qty tabular">{item.qty}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Increase quantity for ${meta.name} ${item.size}`}
                          onClick={() => onUpdateQty(idx, 1)}
                        >
                          +
                        </button>
                        <span className="bag-line-total tabular">
                          {formatCurrency(item.price * item.qty)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {!receipt && hasItems && step === 'bag' && (
          <div className="drawer-footer" id="drawer-footer">
            <div className="drawer-sub-row">
              <span>Subtotal</span>
              <span className="tabular">{formatCurrency(summary.subtotal)}</span>
            </div>
            <div className="drawer-sub-row">
              <span>Shipping</span>
              <span className="tabular">
                {summary.shipping === 0 ? 'Free' : formatCurrency(summary.shipping)}
              </span>
            </div>
            <div className="drawer-total-row">
              <span>Total</span>
              <span className="drawer-total tabular" id="drawer-total">
                {formatCurrency(summary.total)}
              </span>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-full"
              id="checkout-btn"
              onClick={() => setStep('checkout')}
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

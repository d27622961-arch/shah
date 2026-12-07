import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { WHATSAPP_CONCIERGE_NUMBER } from '../data/products';
import { CartItem, CustomerCheckoutInfo, PlacedOrder } from '../types';
import { AtelierVisual } from './AtelierVisual';

interface CheckoutViewProps {
  items: CartItem[];
  confirmedOrder: PlacedOrder | null;
  onBackToBoutique: () => void;
  onPlaceOrder: (order: PlacedOrder) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  confirmedOrder,
  onBackToBoutique,
  onPlaceOrder,
}) => {
  const [form, setForm] = useState<CustomerCheckoutInfo>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    province: 'Punjab',
    postalCode: '',
    country: 'Pakistan',
    paymentMethod: 'cod',
    notes: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const formatPKR = (amount: number) => `Rs. ${amount.toLocaleString()}`;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 5000 || subtotal === 0 ? 0 : 250;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim()) {
      setErrorMsg('Please enter your full name, phone number, city, and complete delivery address.');
      return;
    }
    setErrorMsg('');

    const orderNumber = `MQ-${Math.floor(100000 + Math.random() * 900000)}`;
    const paymentLabel = form.paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Online Payment';

    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} (${item.selectedColor}, ${item.selectedSize}) × ${
          item.quantity
        } = ${formatPKR(item.product.price * item.quantity)}`
    );

    const whatsappMessage = [
      `MANTY QUEEN — NEW PAKISTAN ORDER`,
      `Order Reference: ${orderNumber}`,
      ``,
      `Customer: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Address: ${form.address.trim()}, ${form.city.trim()}, ${form.province} (${form.postalCode})`,
      `Payment Method: ${paymentLabel}`,
      form.notes.trim() ? `Atelier Notes: ${form.notes.trim()}` : null,
      ``,
      `Items Ordered:`,
      ...lines,
      ``,
      `Subtotal: ${formatPKR(subtotal)}`,
      `Delivery (Pakistan): ${shipping === 0 ? 'FREE' : formatPKR(shipping)}`,
      `Total Payable: ${formatPKR(total)}`,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_CONCIERGE_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    onPlaceOrder({
      orderNumber,
      createdAt: new Date().toLocaleString(),
      customer: { ...form },
      items: [...items],
      subtotal,
      shipping,
      total,
      whatsappUrl,
      whatsappMessage,
    });
  };

  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (confirmedOrder) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="bg-[#FAF7F2] border border-[#E8D9D0] p-6 sm:p-10 shadow-sm">
          <div className="flex items-center gap-3 text-[#C85F83] mb-4">
            <CheckCircle2 className="w-6 h-6" />
            <span className="text-xs font-semibold tracking-[0.18em] uppercase">
              Order Confirmation
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#33272A] mb-2">
            Order #{confirmedOrder.orderNumber} Confirmed — Cash on Delivery 🇵🇰
          </h1>
          <p className="text-sm text-[#6B5C60] mb-8">
            Thank you, {confirmedOrder.customer.fullName}. Your order will be delivered across
            Pakistan within 3–4 business days. Send your receipt to our WhatsApp concierge for priority
            dispatch tracking.
          </p>

          <div className="bg-[#F7E8EA] border border-[#C85F83]/40 p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#33272A]">
                Confirm via WhatsApp Concierge
              </p>
              <p className="text-xs text-[#6B5C60] mt-1">
                Your itemized order summary is ready to send in one tap.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={confirmedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-5 bg-[#33272A] text-[#FAF7F2] hover:bg-[#C85F83] transition-colors text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2 rounded-xs"
              >
                <MessageCircle className="w-4 h-4 text-[#E8B4B8]" />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopySummary(confirmedOrder.whatsappMessage)}
                className="h-11 px-4 bg-[#FAF7F2] border border-[#D4C8BE] hover:border-[#33272A] text-xs font-medium text-[#33272A] inline-flex items-center gap-1.5 rounded-xs"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Summary'}</span>
              </button>
            </div>
          </div>

          <div className="border-t border-[#E8D9D0] pt-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="uppercase tracking-wider text-[#6B5C60] mb-1">Delivery Address</p>
                <p className="text-[#33272A] font-semibold">{confirmedOrder.customer.fullName}</p>
                <p className="text-[#6B5C60]">{confirmedOrder.customer.phone}</p>
                <p className="text-[#6B5C60]">
                  {confirmedOrder.customer.address}, {confirmedOrder.customer.city},{' '}
                  {confirmedOrder.customer.province} ({confirmedOrder.customer.postalCode})
                </p>
              </div>
              <div>
                <p className="uppercase tracking-wider text-[#6B5C60] mb-1">Order Details</p>
                <p className="text-[#33272A] font-medium tabular-nums">
                  Reference: {confirmedOrder.orderNumber}
                </p>
                <p className="text-[#6B5C60]">Placed: {confirmedOrder.createdAt}</p>
                <p className="text-[#6B5C60]">
                  Payment:{' '}
                  {confirmedOrder.customer.paymentMethod === 'cod'
                    ? 'Cash on Delivery (COD)'
                    : 'Online Payment'}
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#E8D9D0] border-t border-b border-[#E8D9D0]">
              {confirmedOrder.items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                  className="py-3.5 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#33272A]">{item.product.name}</p>
                    <p className="text-xs text-[#6B5C60]">
                      {item.selectedColor} · {item.selectedSize} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-[#C85F83] tabular-nums">
                    {formatPKR(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#6B5C60]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPKR(confirmedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6B5C60]">
                <span>Delivery (Pakistan)</span>
                <span className="tabular-nums">
                  {confirmedOrder.shipping === 0 ? 'FREE' : formatPKR(confirmedOrder.shipping)}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#33272A] pt-2 border-t border-[#E8D9D0]">
                <span>Total Payable</span>
                <span className="tabular-nums text-[#C85F83]">{formatPKR(confirmedOrder.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E8D9D0]">
            <button
              type="button"
              onClick={onBackToBoutique}
              className="px-6 py-3 bg-[#33272A] text-[#FAF7F2] hover:bg-[#C85F83] transition-colors text-xs font-semibold tracking-wider uppercase rounded-xs"
            >
              Return to Manty Queen Boutique
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <button
        type="button"
        onClick={onBackToBoutique}
        className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#33272A] hover:text-[#C85F83] mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Boutique</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C85F83] font-semibold mb-1.5">
              Secure Checkout 🇵🇰
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#33272A]">
              Delivery &amp; Payment Details
            </h1>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-4 bg-[#F7E8EA] border border-[#C85F83] text-xs font-medium text-[#33272A]"
            >
              {errorMsg}
            </div>
          )}

          <div className="bg-[#FAF7F2] border border-[#E8D9D0] p-6 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#33272A]">
              Shipping Information (Pakistan)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium uppercase tracking-wider text-[#6B5C60] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Ayesha Khan"
                  className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#D8CDC3] text-sm text-[#33272A] focus:outline-none focus:border-[#C85F83]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium uppercase tracking-wider text-[#6B5C60] mb-1.5"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="0300 1234567"
                  className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#D8CDC3] text-sm text-[#33272A] focus:outline-none focus:border-[#C85F83]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs font-medium uppercase tracking-wider text-[#6B5C60] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="client@example.com"
                  className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#D8CDC3] text-sm text-[#33272A] focus:outline-none focus:border-[#C85F83]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-province"
                  className="block text-xs font-medium uppercase tracking-wider text-[#6B5C60] mb-1.5"
                >
                  Province *
                </label>
                <select
                  id="checkout-province"
                  value={form.province}
                  onChange={(e) => setForm({ ...form, province: e.target.value })}
                  className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#D8CDC3] text-sm text-[#33272A] focus:outline-none focus:border-[#C85F83]"
                >
                  <option value="Punjab">Punjab</option>
                  <option value="Sindh">Sindh</option>
                  <option value="Khyber Pakhtunkhwa">Khyber Pakhtunkhwa</option>
                  <option value="Balochistan">Balochistan</option>
                  <option value="Islamabad Capital Territory">Islamabad Capital Territory</option>
                  <option value="Azad Kashmir">Azad Kashmir</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium uppercase tracking-wider text-[#6B5C60] mb-1.5"
                >
                  Complete Address (House, Street, Area) *
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House 14, Street 3, DHA Phase 5"
                  className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#D8CDC3] text-sm text-[#33272A] focus:outline-none focus:border-[#C85F83]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-city"
                  className="block text-xs font-medium uppercase tracking-wider text-[#6B5C60] mb-1.5"
                >
                  City *
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Lahore / Karachi"
                  className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#D8CDC3] text-sm text-[#33272A] focus:outline-none focus:border-[#C85F83]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-postal"
                  className="block text-xs font-medium uppercase tracking-wider text-[#6B5C60] mb-1.5"
                >
                  Postal Code
                </label>
                <input
                  id="checkout-postal"
                  type="text"
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  placeholder="54000"
                  className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#D8CDC3] text-sm text-[#33272A] focus:outline-none focus:border-[#C85F83]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-notes"
                  className="block text-xs font-medium uppercase tracking-wider text-[#6B5C60] mb-1.5"
                >
                  Order Notes (Optional)
                </label>
                <input
                  id="checkout-notes"
                  type="text"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Call before delivery..."
                  className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#D8CDC3] text-sm text-[#33272A] focus:outline-none focus:border-[#C85F83]"
                />
              </div>
            </div>
          </div>

          {/* Payment Options */}
          <div className="bg-[#FAF7F2] border border-[#E8D9D0] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#33272A]">
              Payment Option
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'cod',
                  title: 'Cash on Delivery (COD)',
                  desc: 'Pay cash securely upon courier arrival in Pakistan',
                },
                {
                  id: 'online',
                  title: 'Online Bank Transfer / JazzCash / Easypaisa',
                  desc: 'Direct mobile or bank account settlement',
                },
              ].map((option) => {
                const active = form.paymentMethod === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        paymentMethod: option.id as CustomerCheckoutInfo['paymentMethod'],
                      })
                    }
                    className={`p-4 text-left border transition-colors rounded-xs ${
                      active
                        ? 'bg-[#33272A] text-[#FAF7F2] border-[#33272A]'
                        : 'bg-[#FAF7F2] text-[#33272A] border-[#D8CDC3] hover:border-[#C85F83]'
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider">
                      {option.title}
                    </p>
                    <p
                      className={`text-xs mt-1 ${
                        active ? 'text-[#E8B4B8]' : 'text-[#6B5C60]'
                      }`}
                    >
                      {option.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={items.length === 0}
            className="w-full h-13 px-6 bg-[#33272A] text-[#FAF7F2] hover:bg-[#C85F83] disabled:opacity-40 transition-colors text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center gap-2.5 rounded-xs shadow-sm"
          >
            <MessageCircle className="w-4 h-4 text-[#E8B4B8]" />
            <span>Place Order (Cash on Delivery) — {formatPKR(total)}</span>
          </button>
        </form>

        <aside className="lg:col-span-5 bg-[#F3ECE4]/80 border border-[#E8D9D0] p-6 sm:p-7 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-semibold text-[#33272A] mb-5 pb-3 border-b border-[#DFD5CC]">
            Order Summary
          </h2>

          {items.length === 0 ? (
            <p className="text-sm text-[#6B5C60] py-6">Your shopping bag is currently empty.</p>
          ) : (
            <div className="space-y-4 mb-6 max-h-[380px] overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                  className="flex items-center gap-3.5"
                >
                  <div className="w-16 shrink-0 border border-[#DFD5CC]">
                    <AtelierVisual
                      image={item.product.image}
                      imageFocus={item.product.imageFocus}
                      alt={item.product.name}
                      aspectClass="aspect-[3/4]"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-base font-semibold text-[#33272A] truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#6B5C60]">
                      {item.selectedColor} · {item.selectedSize} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-[#C85F83] tabular-nums shrink-0">
                    {formatPKR(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-[#DFD5CC] pt-4 space-y-2.5 text-sm">
            <div className="flex justify-between text-[#6B5C60]">
              <span>Subtotal</span>
              <span className="tabular-nums text-[#33272A]">{formatPKR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#6B5C60]">
              <span>Delivery (Pakistan)</span>
              <span className="tabular-nums text-[#33272A]">
                {shipping === 0 ? 'FREE' : formatPKR(shipping)}
              </span>
            </div>
            <div className="flex justify-between text-base font-semibold text-[#33272A] pt-3 border-t border-[#DFD5CC]">
              <span>Total Payable</span>
              <span className="tabular-nums text-[#C85F83]">{formatPKR(total)}</span>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#DFD5CC] flex items-start gap-3 text-xs text-[#6B5C60]">
            <ShieldCheck className="w-4 h-4 text-[#C85F83] shrink-0 mt-0.5" />
            <p>
              Orders over Rs. 5,000 include complimentary free delivery across Pakistan with Cash on
              Delivery verification.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};

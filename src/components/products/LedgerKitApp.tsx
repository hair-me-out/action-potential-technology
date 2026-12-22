import { useState } from 'react';
import { Check, Copy, Plus, Trash2 } from 'lucide-react';

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

type CurrencyCode = 'NGN' | 'USD' | 'GBP' | 'EUR';

const CURRENCY_META: Record<CurrencyCode, { symbol: string; locale: string }> = {
  NGN: { symbol: '₦', locale: 'en-NG' },
  USD: { symbol: '$', locale: 'en-US' },
  GBP: { symbol: '£', locale: 'en-GB' },
  EUR: { symbol: '€', locale: 'de-DE' },
};

const INITIAL_ITEMS: LineItem[] = [
  {
    id: 'l-1',
    description: 'Web application architecture and frontend build',
    quantity: 1,
    rate: 1850,
  },
  {
    id: 'l-2',
    description: 'iOS app submission and App Store configuration',
    quantity: 1,
    rate: 950,
  },
];

export function LedgerKitApp() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [vatEnabled, setVatEnabled] = useState(true);
  const [vatRate, setVatRate] = useState(7.5);
  const [items, setItems] = useState<LineItem[]>(INITIAL_ITEMS);
  const [copied, setCopied] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + Math.max(0, item.quantity) * Math.max(0, item.rate),
    0
  );
  const tax = vatEnabled ? subtotal * (Math.max(0, vatRate) / 100) : 0;
  const total = subtotal + tax;

  const formatMoney = (amount: number) => {
    const meta = CURRENCY_META[currency];
    return `${meta.symbol}${amount.toLocaleString(meta.locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `l-${Date.now()}`,
        description: 'New deliverable',
        quantity: 1,
        rate: 250,
      },
    ]);
  };

  const updateItem = (
    id: string,
    field: keyof Omit<LineItem, 'id'>,
    value: string
  ) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (field === 'description') {
          return { ...item, description: value };
        }
        return { ...item, [field]: Number(value) || 0 };
      })
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const copySummary = async () => {
    const lines = [
      'Action Potential Technologies Ltd - Estimate Summary',
      ...items.map(
        (i) =>
          `- ${i.description}: ${i.quantity} x ${formatMoney(i.rate)} = ${formatMoney(i.quantity * i.rate)}`
      ),
      `Subtotal: ${formatMoney(subtotal)}`,
      ...(vatEnabled ? [`VAT (${vatRate}%): ${formatMoney(tax)}`] : []),
      `Total (${currency}): ${formatMoney(total)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <div className="app-shell">
      <div className="app-header-row">
        <div>
          <h3 style={{ margin: '0 0 4px', fontSize: '1.25rem' }}>LedgerKit</h3>
          <p
            style={{
              margin: 0,
              fontSize: '0.92rem',
              color: 'var(--text-secondary)',
            }}
          >
            Fast invoice and project milestone calculator with multi-currency
            formatting and VAT support.
          </p>
        </div>
        <div className="app-badge-row">
          <span className="badge">Web</span>
          <span className="badge">iOS</span>
          <span className="badge">NGN, USD, GBP, EUR</span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div style={{ width: 130 }}>
          <select
            className="select-field"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            aria-label="Select currency"
          >
            <option value="NGN">NGN (₦)</option>
            <option value="USD">USD ($)</option>
            <option value="GBP">GBP (£)</option>
            <option value="EUR">EUR (€)</option>
          </select>
        </div>

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.88rem',
            color: 'var(--text-secondary)',
          }}
        >
          <input
            type="checkbox"
            checked={vatEnabled}
            onChange={(e) => setVatEnabled(e.target.checked)}
          />
          Include VAT
        </label>

        {vatEnabled && (
          <div style={{ width: 92 }}>
            <input
              type="number"
              min="0"
              max="50"
              step="0.5"
              className="input-field"
              value={vatRate}
              onChange={(e) => setVatRate(Number(e.target.value) || 0)}
              aria-label="VAT percentage"
            />
          </div>
        )}

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={addItem}
          style={{ marginLeft: 'auto' }}
        >
          <Plus size={15} />
          Add Line Item
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 82px 120px auto',
              gap: 10,
              alignItems: 'center',
            }}
          >
            <input
              type="text"
              className="input-field"
              value={item.description}
              onChange={(e) =>
                updateItem(item.id, 'description', e.target.value)
              }
              aria-label="Item description"
            />
            <input
              type="number"
              min="1"
              className="input-field"
              value={item.quantity}
              onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
              aria-label="Quantity"
            />
            <input
              type="number"
              min="0"
              step="10"
              className="input-field"
              value={item.rate}
              onChange={(e) => updateItem(item.id, 'rate', e.target.value)}
              aria-label="Unit rate"
            />
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              aria-label={`Remove ${item.description}`}
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                border: '1px solid var(--border)',
                background: 'transparent',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      <div
        style={{
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border)',
          background: 'rgba(9, 13, 20, 0.65)',
          padding: 18,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Subtotal
            </div>
            <div style={{ fontWeight: 600 }}>{formatMoney(subtotal)}</div>
          </div>
          {vatEnabled && (
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                VAT ({vatRate}%)
              </div>
              <div style={{ fontWeight: 600 }}>{formatMoney(tax)}</div>
            </div>
          )}
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Total
            </div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '1.15rem',
                color: 'var(--cyan)',
              }}
            >
              {formatMoney(total)}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={copySummary}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? 'Summary Copied' : 'Copy Summary'}
        </button>
      </div>
    </div>
  );
}

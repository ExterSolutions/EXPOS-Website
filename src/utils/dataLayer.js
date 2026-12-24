/**
 * Google Tag Manager Data Layer helper (GA4 / Google Ads e-commerce spec).
 * https://developers.google.com/tag-platform/tag-manager/datalayer
 *
 * All pushes are safe no-ops if a brand has no google_tag_id configured in Admin
 * (window.dataLayer is just an in-memory array until GTM/gtag loads).
 */

const DEFAULT_CURRENCY = 'CAD';

const getDataLayer = () => {
    if (typeof window === 'undefined') return null;
    window.dataLayer = window.dataLayer || [];
    return window.dataLayer;
};

export const pushToDataLayer = (payload) => {
    try {
        const dl = getDataLayer();
        if (!dl || !payload || typeof payload !== 'object') return;
        dl.push(payload);
    } catch (_) {
        // Never let analytics/GTM interfere with order flow
    }
};

export const formatDataLayerItem = (product = {}) => {
    const qty = Math.max(1, Number(product.quantity ?? product.qty ?? 1) || 1);
    const lineAmount = Number(product.amount ?? product.totalPrice ?? product.price ?? 0) || 0;
    const unitPrice = product.price !== undefined && Number(product.price) > 0
        ? Number(product.price)
        : Number((lineAmount / qty).toFixed(2));

    return {
        item_id: String(product.productCode || product.code || product.id || 'item'),
        item_name: String(product.productName || product.name || product.title || 'Menu Item'),
        item_category: String(product.productType || product.category || 'menu'),
        price: Number(unitPrice.toFixed(2)),
        quantity: qty,
    };
};

export const trackPageView = (pagePath, pageTitle) => {
    if (typeof window === 'undefined') return;
    pushToDataLayer({
        event: 'page_view',
        page_path: pagePath || window.location.pathname + window.location.search,
        page_location: window.location.href,
        page_title: pageTitle || document.title || '',
    });
};

export const trackAddToCart = (product) => {
    if (!product) return;
    const item = formatDataLayerItem(product);
    const value = Number((item.price * item.quantity).toFixed(2));
    pushToDataLayer({ ecommerce: null });
    pushToDataLayer({
        event: 'add_to_cart',
        ecommerce: {
            currency: DEFAULT_CURRENCY,
            value,
            items: [item],
        },
    });
};

export const trackRemoveFromCart = (product) => {
    if (!product) return;
    const item = formatDataLayerItem(product);
    const value = Number((item.price * item.quantity).toFixed(2));
    pushToDataLayer({ ecommerce: null });
    pushToDataLayer({
        event: 'remove_from_cart',
        ecommerce: {
            currency: DEFAULT_CURRENCY,
            value,
            items: [item],
        },
    });
};

export const trackBeginCheckout = ({ items = [], value = 0, coupon = '', deliveryType = '' } = {}) => {
    const formatted = Array.isArray(items) ? items.map(formatDataLayerItem) : [];
    pushToDataLayer({ ecommerce: null });
    pushToDataLayer({
        event: 'begin_checkout',
        delivery_type: deliveryType || undefined,
        ecommerce: {
            currency: DEFAULT_CURRENCY,
            value: Number(Number(value || 0).toFixed(2)),
            ...(coupon ? { coupon } : {}),
            items: formatted,
        },
    });
};

export const trackPurchase = ({
    transactionId,
    value = 0,
    tax = 0,
    shipping = 0,
    coupon = '',
    deliveryType = '',
    items = [],
} = {}) => {
    if (!transactionId) return;

    // Deduplicate across page refreshes so conversions are never double-counted
    const dedupeKey = `dl_purchased_${transactionId}`;
    try {
        if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(dedupeKey)) {
            return;
        }
        if (typeof sessionStorage !== 'undefined') {
            sessionStorage.setItem(dedupeKey, '1');
        }
    } catch (_) {
        // Ignore storage errors in restricted contexts
    }

    const formatted = Array.isArray(items)
        ? items.map((it) => (it?.item_id ? it : formatDataLayerItem(it)))
        : [];

    pushToDataLayer({ ecommerce: null });
    pushToDataLayer({
        event: 'purchase',
        delivery_type: deliveryType || undefined,
        ecommerce: {
            transaction_id: String(transactionId),
            value: Number(Number(value || 0).toFixed(2)),
            tax: Number(Number(tax || 0).toFixed(2)),
            shipping: Number(Number(shipping || 0).toFixed(2)),
            currency: DEFAULT_CURRENCY,
            ...(coupon ? { coupon } : {}),
            items: formatted,
        },
    });
};

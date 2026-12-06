/**
 * src/components/_main/StoreClosedBanner.jsx
 *
 * Reads storeOpen + storeHoursString from GlobalContext.
 * Shows a prominent banner at the TOP of the page when the store is closed.
 * Renders nothing when open — zero cost.
 */
import { useContext } from 'react';
import { GlobalContext } from '../../context/GlobalContext';
import { useSiteDataContext } from '../../context/SiteDataContext';

const StoreClosedBanner = () => {
    const ctx = useContext(GlobalContext);
    const { siteData } = useSiteDataContext();
    const storeOpen        = ctx?.storeOpen        ?? true;
    const storeBusy        = ctx?.storeBusy        ?? false;
    const storeHoursString = ctx?.storeHoursString ?? null;
    const [selectedStore]  = ctx?.selectedStore    || [null];

    if (storeOpen && !storeBusy) return null;

    const phone = selectedStore?.pickup_number || siteData?.contact_phone || '';
    const telHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : '';

    if (storeOpen && storeBusy) {
        return (
            <>
                <div
                    id="store-busy-banner"
                    role="alert"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        zIndex: 99999,
                        background: 'linear-gradient(90deg, #b45309 0%, #d97706 100%)',
                        color: '#fff',
                        textAlign: 'center',
                        padding: '10px 16px',
                        boxShadow: '0 2px 12px rgba(0,0,0,0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        flexWrap: 'wrap',
                        fontSize: '0.92rem',
                        fontWeight: 600,
                        letterSpacing: '0.01em',
                    }}
                >
                    <span style={{ fontSize: '1.15rem' }}>⏳</span>
                    <span>
                        Store is busy right now and not accepting online orders. Please try calling us for faster response or try again later.
                    </span>
                    {phone && (
                        <a
                            href={telHref}
                            style={{
                                background: '#fff',
                                color: '#92400e',
                                padding: '4px 12px',
                                borderRadius: 999,
                                fontWeight: 700,
                                fontSize: '0.85rem',
                                textDecoration: 'none',
                            }}
                        >
                            📞 Call {phone}
                        </a>
                    )}
                </div>
                <div style={{ height: 48 }} aria-hidden="true" />
            </>
        );
    }

    return (
        <>
            {/* ── Top sticky banner ── */}
            <div
                id="store-closed-banner"
                role="alert"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 99999,
                    background: 'linear-gradient(90deg, #b71c1c 0%, #d32f2f 100%)',
                    color: '#fff',
                    textAlign: 'center',
                    padding: '10px 16px',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    flexWrap: 'wrap',
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    letterSpacing: '0.01em',
                }}
            >
                <span style={{ fontSize: '1.2rem' }}>🔒</span>
                <span>We're currently closed.</span>
                {storeHoursString && (
                    <span style={{ fontWeight: 400, opacity: 0.9 }}>
                        We accept orders: <strong>{storeHoursString}</strong>
                    </span>
                )}
            </div>
            {/* Spacer so page content isn't hidden behind the banner */}
            <div style={{ height: 44 }} aria-hidden="true" />
        </>
    );
};

export default StoreClosedBanner;

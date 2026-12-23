import React, { useState } from 'react';

/**
 * Combines Applicable Taxes + Service Fee + Convenience Fee into a single
 * clean "Taxes & Fees" line with an interactive (i) info breakdown popover.
 * Does NOT alter any underlying order totals or backend fee columns.
 */
const TaxesAndFeesRow = ({
    taxAmount = 0,
    taxPercent = 0,
    serviceFee = 0,
    convenienceFee = 0,
    loading = false,
    pending = false,
    variant = 'checkout', // 'checkout' | 'pickup' | 'cart'
}) => {
    const [open, setOpen] = useState(false);

    const tax = Math.max(0, Number(taxAmount) || 0);
    const srv = Math.max(0, Number(serviceFee) || 0);
    const conv = Math.max(0, Number(convenienceFee) || 0);
    const feesCombined = srv + conv;
    const total = tax + feesCombined;

    if (!loading && !pending && total <= 0) {
        return null;
    }

    const breakdownBox = open && (
        <div
            style={{
                marginTop: '6px',
                padding: '10px 12px',
                borderRadius: '8px',
                backgroundColor: '#f9fafb',
                border: '1px solid #e5e7eb',
                fontSize: '0.78rem',
                color: '#374151',
                lineHeight: 1.45,
            }}
        >
            <div style={{ fontWeight: 600, marginBottom: '6px', color: '#111827' }}>
                Taxes &amp; Fees Breakdown
            </div>
            {tax > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span>Applicable Taxes{taxPercent ? ` (${taxPercent}%)` : ''}</span>
                    <span style={{ fontWeight: 500 }}>$ {tax.toFixed(2)}</span>
                </div>
            )}
            {feesCombined > 0 && (
                <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span>Service, Online &amp; Environmental Fee</span>
                        <span style={{ fontWeight: 500 }}>$ {feesCombined.toFixed(2)}</span>
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#6b7280', marginTop: '2px' }}>
                        Helps cover eco-friendly packaging &amp; environmental handling, courier dispatch, and secure online order processing.
                    </div>
                </>
            )}
        </div>
    );

    const infoButton = (
        <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="View Taxes and Fees breakdown"
            aria-expanded={open}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '17px',
                height: '17px',
                marginLeft: '6px',
                borderRadius: '50%',
                border: '1px solid #9ca3af',
                background: open ? '#111827' : 'transparent',
                color: open ? '#ffffff' : '#6b7280',
                fontSize: '11px',
                fontWeight: 700,
                lineHeight: 1,
                cursor: 'pointer',
                padding: 0,
                verticalAlign: 'middle',
            }}
        >
            i
        </button>
    );

    if (variant === 'cart') {
        return (
            <li style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <span className="ttl" style={{ display: 'inline-flex', alignItems: 'center' }}>
                        Taxes &amp; Fees
                        {infoButton}
                    </span>
                    <span className="stts">$ {total.toFixed(2)}</span>
                </div>
                {breakdownBox}
            </li>
        );
    }

    if (variant === 'pickup') {
        return (
            <div className="mb-2">
                <div className="d-flex justify-content-between align-items-center text-muted">
                    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                        Taxes &amp; Fees
                        {infoButton}
                    </span>
                    <span>+${total.toFixed(2)}</span>
                </div>
                {breakdownBox}
            </div>
        );
    }

    return (
        <div className="chk-line" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                    Taxes &amp; Fees
                    {infoButton}
                </span>
                {loading ? (
                    <span className="chk-shimmer" style={{ width: 60 }} />
                ) : pending ? (
                    <span className="chk-pending-fee">—</span>
                ) : (
                    <span>$ {total.toFixed(2)}</span>
                )}
            </div>
            {breakdownBox}
        </div>
    );
};

export default TaxesAndFeesRow;

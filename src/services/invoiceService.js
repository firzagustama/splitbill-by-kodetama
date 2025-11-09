/**
 * Calculate individual shares for an invoice item
 * @param {Object} item Invoice item with price, qty, shared, and splitCount
 * @param {Object} fees Tax and service fees
 * @param {number} subTotal Invoice subtotal
 */
const calculateItemShares = (item, fees, subTotal) => {
    const itemTotal = item.price * item.qty;
    const itemRatio = itemTotal / subTotal;
    
    // Calculate item's portion of fees
    const itemTax = fees.tax * itemRatio;
    const itemService = fees.service * itemRatio;
    
    // Total cost for this item including fees
    const itemTotalWithFees = itemTotal + itemTax + itemService;
    
    // If item is shared, divide by split count
    const perPersonCost = item.shared ? itemTotalWithFees / item.splitCount : itemTotalWithFees;
    
    return {
        itemName: item.name,
        originalPrice: item.price,
        quantity: item.qty,
        subtotal: itemTotal,
        tax: itemTax,
        service: itemService,
        total: itemTotalWithFees,
        isShared: item.shared,
        splitCount: item.splitCount,
        perPerson: perPersonCost
    };
};

/**
 * Calculate splits for an entire invoice
 * @param {Object} invoice Normalized invoice data
 */
const calculateInvoiceSplits = (invoice) => {
    const { items, summary } = invoice;
    
    return items.map(item => 
        calculateItemShares(item, {
            tax: summary.tax,
            service: summary.service
        }, summary.subTotal)
    );
};

/**
 * Format currency in IDR
 */
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR'
    }).format(amount);
};

/**
 * Generate a summary of who owes what
 * @param {Object} invoice Processed invoice with splits
 */
const generateSplitSummary = (invoice) => {
    const splits = calculateInvoiceSplits(invoice);
    
    return {
        items: splits.map(split => ({
            name: split.itemName,
            total: formatCurrency(split.total),
            perPerson: formatCurrency(split.perPerson),
            splitCount: split.splitCount,
            isShared: split.isShared
        })),
        summary: {
            subTotal: formatCurrency(invoice.summary.subTotal),
            tax: formatCurrency(invoice.summary.tax),
            service: formatCurrency(invoice.summary.service),
            total: formatCurrency(invoice.summary.total)
        }
    };
};

module.exports = {
    calculateItemShares,
    calculateInvoiceSplits,
    generateSplitSummary,
    formatCurrency
};
export const calculatePrice = (data) => {
    const { length, width, height, unit, quantity, material, printType, coating } = data;

    // Base rates per unit volume (in cubic mm)
    // Convert all to mm first
    let l = parseFloat(length) || 0;
    let w = parseFloat(width) || 0;
    let h = parseFloat(height) || 0;

    if (unit === 'cm') {
        l *= 10; w *= 10; h *= 10;
    } else if (unit === 'in') {
        l *= 25.4; w *= 25.4; h *= 25.4;
    }

    const area = 2 * (l * w + l * h + w * h); // Surface area approximation in sq mm
    const volume = l * w * h;

    // Base material cost per sq meter
    const materialRates = {
        'Corrugated Single Wall': 1.5,
        'Corrugated Double Wall': 2.5,
        'Cardboard': 1.2,
        'Rigid Board': 4.0,
        'Kraft': 1.0
    };

    // Print cost multiplier
    const printRates = {
        'No Print': 1,
        'Single Color': 1.2,
        'Full Color': 1.5
    };

    // Coating cost multiplier
    const coatingRates = {
        'None': 1,
        'Matte': 1.1,
        'Glossy': 1.15,
        'UV Spot': 1.25
    };

    const baseRate = materialRates[material] || 1;
    const printRate = printRates[printType] || 1;
    const coatingRate = coatingRates[coating] || 1;

    // Calculate unit price
    // Area in sq meters * rate
    let unitPrice = (area / 1000000) * baseRate * printRate * coatingRate;

    // Add base setup fee amortization
    unitPrice += (50 / quantity); // $50 setup fee spread across quantity

    // Minimum price per box
    unitPrice = Math.max(unitPrice, 0.5);

    // Volume discount
    if (quantity >= 1000) unitPrice *= 0.8;
    else if (quantity >= 500) unitPrice *= 0.9;
    else if (quantity >= 100) unitPrice *= 0.95;

    return {
        unitPrice: parseFloat(unitPrice.toFixed(2)),
        totalPrice: parseFloat((unitPrice * quantity).toFixed(2))
    };
};

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export interface PincodeResult {
  valid: boolean;
  serviceable: boolean;
  cityHint?: string;
  etaText: string;
  codAvailable: boolean;
}

export function checkIndianPincode(pincode: string): PincodeResult {
  const clean = pincode.trim();
  if (!/^[1-9][0-9]{5}$/.test(clean)) {
    return {
      valid: false,
      serviceable: false,
      etaText: 'Please enter a valid 6-digit Indian pincode.',
      codAvailable: false,
    };
  }

  const firstDigit = clean[0];
  const metroMap: Record<string, { city: string; days: string }> = {
    '1': { city: 'Delhi NCR / North India', days: '2–3 business days' },
    '2': { city: 'Uttar Pradesh / Uttarakhand', days: '3–4 business days' },
    '3': { city: 'Rajasthan / Gujarat', days: '2–4 business days' },
    '4': { city: 'Mumbai / Maharashtra / Goa', days: '1–3 business days' },
    '5': { city: 'Bengaluru / Hyderabad / South', days: '2–3 business days' },
    '6': { city: 'Chennai / Kerala / Tamil Nadu', days: '2–4 business days' },
    '7': { city: 'Kolkata / East & Northeast', days: '3–5 business days' },
    '8': { city: 'Bihar / Jharkhand', days: '4–5 business days' },
    '9': { city: 'Priority Defence / Regional Hub', days: '4–6 business days' },
  };

  const info = metroMap[firstDigit] || { city: 'India Serviceable Zone', days: '3–5 business days' };

  return {
    valid: true,
    serviceable: true,
    cityHint: info.city,
    etaText: `Estimated insulated delivery in ${info.days} (${info.city}).`,
    codAvailable: true,
  };
}

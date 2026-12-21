import React, { useState } from 'react';
import { MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import { checkIndianPincode, PincodeResult } from '../../utils/format';

interface PincodeCheckerProps {
  onVerified?: (pincode: string, result: PincodeResult) => void;
  initialPincode?: string;
}

export const PincodeChecker: React.FC<PincodeCheckerProps> = ({
  onVerified,
  initialPincode = '',
}) => {
  const [pincode, setPincode] = useState(initialPincode);
  const [result, setResult] = useState<PincodeResult | null>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const res = checkIndianPincode(pincode);
    setResult(res);
    if (res.valid && onVerified) {
      onVerified(pincode.trim(), res);
    }
  };

  return (
    <div className="border border-sage/50 rounded-md p-4 bg-cream/60">
      <div className="flex items-center gap-2 text-xs font-semibold text-brown mb-2">
        <MapPin className="w-4 h-4 text-olive" aria-hidden="true" />
        <span>Check Delivery Availability</span>
      </div>
      <form onSubmit={handleCheck} className="flex gap-2">
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={pincode}
          onChange={(e) => setPincode(e.target.value.replace(/[^\d]/g, ''))}
          placeholder="Enter 6-digit pincode (e.g. 560038)"
          aria-label="Delivery pincode"
          className="flex-1 min-w-0 bg-white border border-sage/60 rounded px-3 py-2 text-sm text-brown placeholder:text-brown/50"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Check
        </button>
      </form>
      {result && (
        <div
          className={`mt-2.5 flex items-start gap-2 text-xs ${
            result.valid ? 'text-brown' : 'text-brown'
          }`}
        >
          {result.valid ? (
            <CheckCircle2 className="w-4 h-4 text-olive shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-4 h-4 text-brown shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div>
            <p className="font-medium">{result.etaText}</p>
            {result.valid && result.codAvailable && (
              <p className="text-brown/75 mt-0.5">
                Cash on Delivery (COD) available · Temperature-protected packaging
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

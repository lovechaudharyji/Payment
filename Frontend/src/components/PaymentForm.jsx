

export default function PaymentForm({
  merchantName,
  upiId,
  amount,
  notes,
  onAmountChange,
  onNotesChange,
  onDownloadQR,
  onGenerateLink,
  loading,
  
}) {
  return (
    <>
      <style>
        {`
          @keyframes shine {
            0% { left: -75%; }
            100% { left: 125%; }
          }

          .btn-shine::before {
            content: "";
            position: absolute;
            top: 0;
            left: -75%;
            width: 50%;
            height: 100%;
            background: linear-gradient(
              120deg,
              rgba(255, 255, 255, 0.2) 0%,
              rgba(255, 255, 255, 0.6) 50%,
              rgba(255, 255, 255, 0.2) 100%
            );
            transform: skewX(-25deg);
            opacity: 0;
            transition: opacity 0.2s;
            z-index: 10;
          }

          .btn-shine:hover::before {
            animation: shine 1.2s forwards;
            opacity: 1;
          }
        `}
      </style>

      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 p-4 space-y-">
        <div className="text-center">
        </div>

        <div className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Merchant Name
            </label>
            <input
              value={merchantName}
              disabled
              className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 text-gray-700"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-700">UPI ID</label>
            <input
              value={upiId}
              disabled
              className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 text-gray-700"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Transaction Amount
            </label>
            <input
              type="number"
              value={amount}
              onChange={onAmountChange}
              placeholder="Enter amount"
              className="w-full rounded-lg border px-3 py-2 text-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
            />
          </div>

          <div>
            <label className="block mb- font-semibold text-gray-700">Notes</label>
            <textarea
              value={notes}
              onChange={onNotesChange}
              placeholder="Enter notes"
              className="w-full rounded-lg border px-3 py-2 text-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
            />
          </div>
        </div>

        <div className="flex justify-center items-center gap-4 pt-10">
          <button
            onClick={onDownloadQR}
            className="relative group flex items-center justify-center px-2.5 py-2 rounded-full bg-[#0052D4] text-white font-semibold shadow-md overflow-hidden transition-all duration-300 btn-shine"
          >
            <span className="relative z-10">Download QR Code</span>
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-[#0052D4] to-[#4364F7] z-0"></div>
          </button>

          <button
            onClick={onGenerateLink}
            disabled={loading}
            className="relative group flex items-center justify-center px-2.5 py-2 rounded-full bg-[#0052D4] text-white font-semibold shadow-md overflow-hidden transition-all duration-300 btn-shine disabled:opacity-60"
          >
            <span className="relative z-10">
              {loading ? "⚡ Generating..." : "Generate Razorpay Link"}
            </span>
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-[#0052D4] to-[#4364F7] z-0"></div>
          </button>
        </div>
      </div>
    </>
  );
}






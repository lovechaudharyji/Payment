
import React, { useState } from "react";
import QRCode from "react-qr-code";

export default function QRPreview({ qrRef, qrValue, merchantName, upiId, razorpayLink }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!razorpayLink) return;
    navigator.clipboard.writeText(razorpayLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col items-center rounded-2xl border border-gray-200 bg-white shadow-lg p-4 space-y-2">
      <h1 className="flex items-center gap-2 font-bold text-2xl text-gray-600">
        For Payment Through UPI Only
      </h1>

      {/* Main card content (merchant, QR, upi, logos) */}
      {/* <div className="w-full text-center">
        <h3 className="text-2xl font-bold text-gray-800">{merchantName}</h3>

        <div ref={qrRef} className="flex justify-center py-4">
          {qrValue ? (
            <QRCode value={qrValue} size={180} />
          ) : (
            <div className="text-gray-400 text-sm w-44 h-44 flex items-center justify-center border border-dashed rounded">
              Enter amount to generate QR
            </div>
          )}
        </div>

        <div className="text-lg font-medium text-gray-700">{upiId}</div>
        <div className="text-sm text-gray-500">Scan and pay using any UPI app</div>

        <div className="flex gap-4 justify-center items-center flex-wrap mt-3">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/6/65/BHIM_SVG_Logo.svg"
            className="h-6 object-contain"
            alt="BHIM"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg"
            className="h-6 object-contain"
            alt="GPay"
          />
          <img
            src="https://download.logo.wine/logo/PhonePe/PhonePe-Logo.wine.png"
            className="h-6 object-contain"
            alt="PhonePe"
          />
          <img
            src="https://play-lh.googleusercontent.com/IWU8HM1uQuW8wVrp6XpyOOJXvb_1tDPUDAOfkrl83RZPG9Ww3dCY9X1AV6T1atSvgXc"
            className="h-6 object-contain"
            alt="Paytm"
          />
          <img
            src="https://download.logo.wine/logo/Amazon_Pay/Amazon_Pay-Logo.wine.png"
            className="h-6 object-contain"
            alt="Amazon Pay"
          />
        </div>
      </div> */}
      <div className="w-full text-center bg-white rounded-xl shadow-md border border-gray-200 p-3">
  <h3 className="text-2xl font-bold text-gray-800 ">{merchantName}</h3>

  <div ref={qrRef} className="flex justify-center py-3">
    {qrValue ? (
      <QRCode value={qrValue} size={180} />
    ) : (
      <div className="text-gray-400 text-sm w-44 h-44 flex items-center justify-center border border-dashed rounded">
        Enter amount to generate QR
      </div>
    )}
  </div>

  <div className="text-lg font-medium text-gray-700">{upiId}</div>
  <div className="text-sm text-gray-500 mb-3">Scan and pay using any UPI app</div>

  <div className="flex gap-4 justify-center items-center flex-wrap mt-3">
    <img
      src="https://upload.wikimedia.org/wikipedia/en/6/65/BHIM_SVG_Logo.svg"
      className="h-6 object-contain"
      alt="BHIM"
    />
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg"
      className="h-6 object-contain"
      alt="GPay"
    />
    <img
      src="https://download.logo.wine/logo/PhonePe/PhonePe-Logo.wine.png"
      className="h-6 object-contain"
      alt="PhonePe"
    />
    <img
      src="https://play-lh.googleusercontent.com/IWU8HM1uQuW8wVrp6XpyOOJXvb_1tDPUDAOfkrl83RZPG9Ww3dCY9X1AV6T1atSvgXc"
      className="h-6 object-contain"
      alt="Paytm"
    />
    <img
      src="https://download.logo.wine/logo/Amazon_Pay/Amazon_Pay-Logo.wine.png"
      className="h-6 object-contain"
      alt="Amazon Pay"
    />
  </div>
</div>

 <h1 className="flex items-center gap-2 font-bold text-xl text-gray-600">
        Payment with Debit & Credit Cards, Net Banking, UPI, Others
      </h1>
      {/* Razorpay Link Section */}
      <div className="w-full p-3 border border-dashed border-gray-300 bg-gray-50 rounded-lg text-center text-sm">
        {razorpayLink ? (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={razorpayLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold hover:underline break-all"
            >
              🔗 Open Razorpay Link
            </a>

            <button
              onClick={handleCopy}
              className="px-4 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              {copied ? "✅ Copied!" : "Copy Link"}
            </button>
          </div>
        ) : (
          <span className="text-gray-400">Razorpay Link will appear here</span>
        )}
      </div>
    </div>
  );
}






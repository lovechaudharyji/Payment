
import React, { useState, useEffect, useRef } from "react";
import QRPreview from "./QRPreview";
import PaymentForm from "./PaymentForm";
import logo from "../assets/images/Logo.png";

export default function PaymentAndQR() {
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [qrValue, setQrValue] = useState("");
  const [razorpayLink, setRazorpayLink] = useState("");
  const [loading, setLoading] = useState(false);
  const qrRef = useRef();

  const merchantName = "SUPRANS";
  const upiId = "lumbee@kotak";

  useEffect(() => {
    if (amount && Number(amount) > 0) {
      const encodedNotes = encodeURIComponent(notes || "");
      setQrValue(
        `upi://pay?pa=${upiId}&pn=${merchantName}&am=${amount}&cu=INR&tn=${encodedNotes}`
      );
    } else {
      setQrValue("");
    }
  }, [amount, notes]);

  const downloadQR = () => {
    if (!qrRef.current) return alert("QR code not ready");

    const svg = qrRef.current.querySelector("svg");
    if (!svg) return alert("QR code SVG not found");

    const svgData = new XMLSerializer().serializeToString(svg);
    const svgWithNamespace = svgData.includes(
      'xmlns="http://www.w3.org/2000/svg"'
    )
      ? svgData
      : svgData.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');

    const svg64 = btoa(unescape(encodeURIComponent(svgWithNamespace)));
    const image64 = "data:image/svg+xml;base64," + svg64;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      const pngUrl = canvas.toDataURL("image/png");

      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = "upi_qr.png";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };

    img.onerror = () => {
      alert("Failed to load SVG image for download.");
    };

    img.src = image64;
  };

  const generateRazorpayLink = async () => {
    if (!amount || Number(amount) <= 0) return alert("Enter valid amount");
    setLoading(true);
    setRazorpayLink("");
    try {
      const res = await fetch("http://localhost:5000/create-payment-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Number(amount), notes }),
      });
      const data = await res.json();
      setRazorpayLink(data.link || "Error generating link");
    } catch (e) {
      setRazorpayLink("Error generating Razorpay link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Global styles for shine animation */}
      <style>{`
        @keyframes shine-move {
          0%   { left: -75%; }
          100% { left: 125%; }
        }

        .shine-effect {
          position: relative;
          display: inline-block;
          overflow: hidden;
        }

        .shine-effect::before {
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
          transform: skewX(-20deg);
          animation: shine-move 2s linear infinite;
          z-index: 10;
          pointer-events: none;
        }
      `}</style>

      <div className="min-h-screen flex flex-col bg-gray-100">
        {/* Header Section */}
        <div className="flex items-center justify-between px-6 py-4 bg-white shadow">
          {/* Logo with Shine Animation */}
          <div className="flex flex-col items-center shine-effect">
            <img src={logo} alt="Logo" className="w-35 h-10" />
          </div>

          {/* Center Heading */}
          <h1 className="text-3xl font-bold text-gray-800 text-center flex-1">
            Payment Link Generate
          </h1>

          {/* Empty space for layout balance */}
          <div className="w-20" />
        </div>

        {/* Main Content: Form + QR Preview */}
        <div className="max-w-6xl mx-auto mt-5 bg-white rounded-xl shadow-md flex flex-col md:flex-row gap-6">
          <PaymentForm
            merchantName={merchantName}
            upiId={upiId}
            amount={amount}
            notes={notes}
            onAmountChange={(e) => setAmount(e.target.value)}
            onNotesChange={(e) => setNotes(e.target.value)}
            onDownloadQR={downloadQR}
            onGenerateLink={generateRazorpayLink}
            loading={loading}
            razorpayLink={razorpayLink}
          />
          <QRPreview
            qrRef={qrRef}
            qrValue={qrValue}
            merchantName={merchantName}
            upiId={upiId}
            razorpayLink={razorpayLink}
          />
        </div>
      </div>
    </>
  );
}
 

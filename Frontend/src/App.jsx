  // const generateRazorpayLink = async () => {
  //   if (!amount || Number(amount) <= 0) {
  //     alert("Please enter a valid amount.");
  //     return;
  //   }
  //   setLoading(true);
  //   setRazorpayLink('');
  //   try {
  //     const res = await fetch('http://localhost:5000/create-payment-link', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({ amount: Number(amount), notes }),
  //     });

  //     if (!res.ok) throw new Error('Failed to generate link');

  //     const data = await res.json();

  //     if (data.link) {
  //       setRazorpayLink(data.link);
  //     } else {
  //       setRazorpayLink('Error: No link returned');
  //     }
  //   } catch (error) {
  //     setRazorpayLink('Error generating Razorpay link.');
  //     console.error(error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };


import React from 'react';
import PaymentAndQR from './components/PaymentAndQR';

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <PaymentAndQR />
    </div>
  );
}

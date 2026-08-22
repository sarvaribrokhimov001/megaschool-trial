"use client";

import { useEffect, useState } from "react";

export default function Cookie() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookieAccepted");

    if (!accepted) {
      setShow(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookieAccepted", "true");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-5 left-5 right-5 md:left-auto md:w-[400px] bg-black shadow-2xl rounded-2xl p-6 z-50 border border-white">
      <h3 className="font-bold text-xl text-lime-600"> Cookie xabarnomasi </h3>
      <p className="text-lime-600 mt-3 font-bold"> Saytdan foydalanish tajribangizni yaxshilash uchun cookie fayllaridan foydalanamiz. </p>
      <button onClick={accept} className="font-bold mt-5 bg-black text-white hover:bg-white hover:text-black px-6 py-3 rounded-xl"> Qabul qilish </button>
    </div>
  );
}
"use client";

import { useState } from "react";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const faq = [
    {
      question: "Qanday ro‘yxatdan o‘tsam bo‘ladi ?",
      answer: "Ro‘yxatdan onlayn tarzda yoki o‘quv markazimizga tashrif buyurib o‘tishingiz mumkin.",
    },
    {
      question: "Sertifikat berasizlarmi ?",
      answer: "Ha. Har bir o‘quvchiga rasmiy sertifikat taqdim etiladi.",
    },
    {
      question: "Onlayn o‘qish imkoniyati bormi ?",
      answer: "Ha. Bizda ham onlayn, ham oflayn kurslar mavjud.",
    },
    {
      question: "Kurslar qancha davom etadi ?",
      answer: "Kurs davomiyligi yo‘nalishga qarab odatda 2 oydan 8 oygacha bo‘ladi.",
    },
  ];

  return (
    <section className="bg-black py-24 border-3 border-lime-600">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center">
          <span className="text-lime-600 text-2xl font-bold"> KO‘P SO‘RALADIGAN SAVOLLAR </span>
          <h2 className="text-4xl font-bold text-lime-600 mt-3"> Tez-tez so‘raladigan savollar </h2>
        </div>

        <div className="mt-12">
          {faq.map((item, index) => (
            <div key={index} className="border rounded-xl mb-5 overflow-hidden">
              <button className="w-full flex justify-between items-center p-6 bg-black text-lime-600 text-2xl text-left font-bold" onClick={() => setOpen(open === index ? null : index)}> {item.question}
                <span> {open === index ? "-" : "+"} </span>
              </button>

              {open === index && (
                <div className="px-6 pb-6 text-lime-600 text-2xl font-bold"> {item.answer} </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
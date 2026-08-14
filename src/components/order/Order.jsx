"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function Order() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    course: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("Arizangiz muvaffaqiyatli yuborildi !" , {
      style: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "black",
        color: "lime",
        fontWeight: "bold",
        fontSize: "17px",
        width: "800px"
      }
    });

    setForm({
      name: "",
      phone: "",
      course: "",
    });
  };

  return (
    <section id="order" className="py-24 bg-black border-3 border-lime-600">
      <div className="max-w-3xl mx-auto bg-neutral-900 rounded-3xl shadow-xl p-10">
        <div className="text-center">
          <h2 className="text-4xl text-lime-600 font-bold"> Hoziroq ro‘yxatdan o‘ting </h2>
          <p className="text-lime-600 font-bold mt-3"> Maydonlarni to‘ldiring va menejerimiz siz bilan tez orada bog‘lanadi. </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          <input type="text" name="name" placeholder="To‘liq FIO" required value={form.name} onChange={handleChange} className="w-full pl-6 border-3 border-lime-600 text-lime-600 text-2xl font-bold rounded-xl p-4" />
          <input type="number" name="phone" placeholder="+998" required value={form.phone} onChange={handleChange} className="w-full border-3 pl-6 border-lime-600 text-lime-600 font-bold text-2xl rounded-xl p-4" />
            <select name="course" value={form.course} onChange={handleChange} required className="w-full border-3 rounded-xl p-4 border-lime-600 pl-6 text-lime-600 font-bold text-2xl">
              <option value="" className="font-bold text-2xl text-lime-600 bg-black"> Kursni tanlang </option>
              <option value="Frontend" className="font-bold text-2xl text-lime-600 bg-black"> Frontend </option>
              <option value="Backend" className="font-bold text-2xl text-lime-600 bg-black"> Backend </option>
              <option value="IELTS" className="font-bold text-2xl text-lime-600 bg-black"> IELTS </option>
              <option value="Mathematics" className="font-bold text-2xl text-lime-600 bg-black"> Matematika </option>
              <option value="Graphic Design" className="font-bold text-2xl text-lime-600 bg-black"> Grafik dizayn </option>
            </select>

          <button className="w-full bg-lime-600 text-black font-bold text-2xl hover:bg-black transition hover:text-lime-600 py-4 rounded-xl"> Yuborish </button>
        </form>
      </div>
    </section>
  );
}
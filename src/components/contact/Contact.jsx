export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-black border-3 border-lime-600">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-4xl font-bold text-lime-600"> Biz bilan bog‘laning </h2>
          <p className="text-lime-600 font-bold text-[20px] mt-5"> Istalgan vaqtda biz bilan bog‘lanishingiz mumkin. </p>

          <div className="mt-8 space-y-4">
            <p className="font-bold text-lime-600 text-2xl"> 📍 Toshkent, O‘zbekiston </p>
            <p className="font-bold text-lime-600 text-2xl"> 📞 +998 (78) 777-77-07 </p>
            <p className="font-bold text-lime-600 text-2xl"> 📧 mega-school@gmail.com </p>
            <p className="font-bold text-lime-600 text-2xl"> 🕒 Dushanba – Shanba | 09:00 – 20:00 </p>
          </div>
        </div>

        {/* <div>
          <iframe title="map" className="rounded-2xl w-full h-[400px]" src="https://maps.google.com/maps?q=Tashkent&t=&z=13&ie=UTF8&iwloc=&output=embed" />
        </div> */}
      </div>
    </section>
  );
}
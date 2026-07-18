const testimonials = [
  {
    name: "Ali",
    course: "Frontend",
    comment: "Ustozlar barcha mavzularni juda tushunarli tarzda tushuntirishadi. Kursni tugatganimdan so‘ng ilk ishimni topdim.",
  },
  {
    name: "Madina",
    course: "IELTS",
    comment: "IELTS natijamni 5.5 balldan 7.5 ballgacha oshirdim. MegaSchool jamoasiga katta rahmat !",
  },
  {
    name: "Bekzod",
    course: "Backend",
    comment: "Amaliy mashg‘ulotlar juda foydali va qiziqarli bo‘ldi. Barchaga tavsiya qilaman!",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-black border-3 border-lime-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <span className="text-lime-600 text-2xl font-bold"> FIKRLAR </span>
          <h2 className="text-4xl font-bold mt-2 text-lime-600"> O‘quvchilarimiz nima deydi ? </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {testimonials.map((item) => (
            <div key={item.name} className="bg-black rounded-2xl shadow-lg p-8">
              <div className="text-yellow-500 text-2xl"> ⭐⭐⭐⭐⭐ </div>
                <p className="text-lime-600 font-bold mt-5 leading-7"> "{item.comment}" </p>

              <div className="mt-8">
                <h3 className="font-bold text-2xl text-lime-600"> {item.name} </h3>
                <p className="text-lime-600 font-bold"> {item.course} o‘quvchisi </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
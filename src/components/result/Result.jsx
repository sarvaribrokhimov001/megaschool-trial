const results = [
  { number: "2500+", title: "O‘quvchilar" },
  { number: "98%", title: "Muvaffaqiyat darajasi" },
  { number: "150+", title: "Sertifikatlar" },
  { number: "25+", title: "O‘qituvchilar" },
];

export default function Result() {
  return (
    <section id="results" className="bg-black text-lime-600 border-3 border-lime-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold"> Bizning Natijalarimiz </h2>
          <p className="mt-4 text-lime-600 font-bold"> Minglab o‘quvchilar MegaSchool bilan muvaffaqiyatga erishdi. </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mt-14">
          {results.map((item) => (
            <div key={item.title} className="bg-gray-800 rounded-2xl p-8 text-center">
              <h3 className="text-5xl font-bold text-green-600"> {item.number} </h3>
              <p className="mt-3 text-green-600 font-bold"> {item.title} </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
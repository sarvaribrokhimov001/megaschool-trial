export default function About() {
  const data = [
    { number: "10+", title: "Yillik tajriba" },
    { number: "2500+", title: "Mamnun o‘quvchilar" },
    { number: "25+", title: "Professional ustozlar" },
    { number: "15+", title: "Kurslar" },
  ];

  return (
    <section id="about" className="bg-black border-3 border-lime-600">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img src="https://avatars.mds.yandex.net/get-altay/1464052/2a00000185de813273a0b82100bb2b8fd8f8/orig" alt="about" className="rounded-3xl shadow-xl" />
        </div>

        <div>
          <span className="text-lime-600 text-2xl font-bold"> BIZ HAQIMIZDA </span>
          <h2 className="text-4xl font-bold mt-3 text-green-600"> MegaSchoolga xush kelibsiz ! </h2>
          <p className="text-lime-600 font-bold mt-6 leading-8"> MegaSchool — ingliz tili, dasturlash, matematika va IT yo‘nalishlarida ta’lim beruvchi yetakchi o‘quv markazlaridan biri. Biz tajribali 
            ustozlar va zamonaviy o‘qitish usullari orqali o‘quvchilarga amaliy bilim va ko‘nikmalarni egallashda yordam beramiz. 
          </p>

          <div className="grid grid-cols-2 gap-6 mt-10">
            {data.map((item) => (
              <div key={item.title} className="bg-neutral-900 rounded-xl shadow-md p-6 hover:bg-lime-600 transition-all duration-300 group">
                <h3 className="text-3xl font-bold text-lime-600 group-hover:text-white"> {item.number} </h3>
                <p className="mt-2 text-lime-600 font-bold group-hover:text-white"> {item.title} </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
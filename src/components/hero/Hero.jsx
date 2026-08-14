export default function Hero() {
  return (
    <section className="pt-52 bg-black border-3 border-lime-600 min-h-[800px] flex items-center">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[45%_55%] gap-10 items-center px-6">
        <div className="text-white">
          <span className="inline-block bg-inherit text-lime-600 border-3 border-lime-600 px-4 py-2 mt-5 rounded-full font-bold"> #1 O‘quv markazi </span>
          <h1 className="text-5xl md:text-7xl font-bold text-lime-600 mt-8 leading-tight"> Bugungi ta’lim <br /> Ertangi yetakchilik ! </h1>
          <p className="mt-6 text-lg font-bold text-lime-600"> MegaSchool — zamonaviy o‘quv markazi bo‘lib, unda o‘quvchilar tajribali ustozlar yordamida Ingliz tili, Dasturlash, Matematika va IT 
            ko‘nikmalarini rivojlantiradilar.
          </p>

          <div className="mt-10 flex gap-5 flex-wrap">
            <a href="#order">
              <button className="bg-black text-lime-600 border-lime-600 border-3 text-[20px] px-8 py-4 rounded-xl font-bold hover:scale-105 duration-300"> O‘qishni boshlang </button>
            </a>

            <a href="#courses">
              <button className="border-3 bg-inherit text-lime-600 border-lime-600 font-bold text-[20px] px-8 py-4 rounded-xl hover:bg-lime-600 hover:text-white duration-300"> Kurslarni ko‘rish </button>
            </a>          
          </div>

          <div className="grid grid-cols-3 gap-6 mt-16">
            <div>
              <h2 className="text-4xl font-bold text-lime-600"> 2500+ </h2>
              <p className="text-lime-600 font-bold"> O‘quvchilar </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-lime-600"> 25+ </h2>
              <p className="text-lime-600 font-bold"> O‘qituvchilar </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-lime-600"> 15+ </h2>
              <p className="text-lime-600 font-bold"> Kurslar </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <video controls className="w-full max-w-[750px] h-[300px] md:h-[420px] lg:h-[500px] object-cover rounded-3xl shadow-2xl">
            <source src="/videos/hero.mp4" type="video/mp4" /> 
          </video>
        </div>
      </div>
    </section>
  );
}
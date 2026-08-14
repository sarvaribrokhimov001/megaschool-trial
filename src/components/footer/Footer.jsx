import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-lime-600 border-3 border-lime-600">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-4xl font-bold"> MegaSchool </h2>
          <p className="text-lime-600 font-bold mt-4"> Barcha uchun zamonaviy ta'lim markazi. </p>
        </div>

        <div>
          <h3 className="font-bold mb-4 text-2xl"> Navigatsiya </h3>
          <ul className="space-y-3 text-lime-600 font-bold">
            <li> <Link href="/"> Bosh sahifa </Link> </li>
            <li> <a href="#about"> Biz haqimizda </a> </li>
            <li> <a href="#courses"> Kurslar </a> </li>
            <li> <a href="#contact"> Aloqa </a> </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4 text-2xl"> Kurslar </h3>
          <ul className="space-y-3 text-lime-600 font-bold">
            <li> Frontend </li>
            <li> Backend </li>
            <li> IELTS </li>
            <li> Matematika </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4 text-2xl"> Aloqa </h3>
          <p className="text-lime-600 font-bold"> +998 (78) 777-77-07 </p>
          <p className="text-lime-600 font-bold mt-2"> mega-school@gmail.com </p>
        </div>
      </div>

      <p className="border-t border-gray-700 text-center py-6 text-lime-600 font-bold"> © 2026 MegaSchool. Barcha huquqlar himoyalangan. </p>
    </footer>
  );
}
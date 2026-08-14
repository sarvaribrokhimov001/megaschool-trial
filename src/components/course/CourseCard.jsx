export default function CourseCard({ title, description, duration, students }) {
  return (
    <div className="bg-neutral-900 rounded-2xl shadow-lg p-7 hover:-translate-y-2 duration-300">
      <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-3xl"> 📘 </div>
        <h3 className="text-2xl text-lime-600 font-bold mt-5"> {title} </h3>
        <p className="text-lime-600 font-bold mt-4"> {description} </p>

      <div className="flex justify-between mt-6 text-sm text-lime-600 font-bold">
        <span> {duration} </span>
        <span> {students} </span>
      </div>

      <a href="https://megaschool.uz/" target="blank">
        <button className="w-full mt-6 border-3 border-lime-600 text-lime-600 font-bold text-[20px] py-3 rounded-xl hover:bg-lime-600 hover:text-white "> Batafsil ma’lumot olish </button>
      </a>
    </div>
  );
}
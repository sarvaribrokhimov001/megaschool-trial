import TeacherCard from "./TeacherCard";

export default function Teachers() {
  const teachers = [
    {
      name: "Mr.Dilshod",
      subject: "Frontend bo‘yicha mentor",
      image: "/images/Mr__Dilshod.jpg",
    },
    {
      name: "Mr.Ibrokhimov",
      subject: `IELTS o‘qituvchisi`,
      result: `Umumiy IELTS natijasi: 9.0`,
      image: "/images/Mr__Ibrokhimov.jpg",
    },
    {
      name: "Mr.Olimjon",
      subject: "Backend bo‘yicha mentor",
      image: "/images/Mr__Olimjon.jpg",
    },
    {
      name: "Mr.Otabek",
      subject: "Matematika o‘qituvchisi",
      image: "/images/Mr__Otabek.jpg",
    },
    {
      name: "Mr.Timur",
      subject: "Umumiy ingliz tili o‘qituvchisi",
      image: "/images/Mr__Timur.jpg",
    },
    {
      name: "MS.Madina",
      subject: "Ona tili o‘qituvchisi",
      image: "/images/MS__Madina.webp",
    }
  ];

  return (
    <section id="teachers" className="bg-black border-3 border-lime-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <span className="text-lime-600 text-2xl font-bold"> BIZNING JAMOA </span>
          <h2 className="text-4xl font-bold text-lime-600 mt-3"> Ustozlarimiz bilan tanishing </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {teachers.map((teacher) => (
            <TeacherCard key={teacher.name} {...teacher} />
          ))}
        </div>
      </div>
    </section>
  );
}
import CourseCard from "./CourseCard";

export default function Courses() {
  const courses = [
    {
      title: "Frontend dasturlash",
      description: "HTML, CSS, JavaScript, React, Next.js",
      duration: "6 Oy davomida",
      students: "350 O‘quvchilar",
    },
    {
      title: "Backend dasturlash",
      description: "Node.js, Express, MongoDB",
      duration: "8 Oy davomida",
      students: "220 O‘quvchilar",
    },
    {
      title: "IELTS imtihoniga tayyorgarlik",
      description: "Listening, Reading, Writing, Speaking",
      duration: "4 Oy davomida",
      students: "480 O‘quvchilar",
    },
    {
      title: "Matematika",
      description: "School & University Mathematics",
      duration: "5 Oy davomida",
      students: "260 O‘quvchilar",
    },
    {
      title: "Grafik dizayn",
      description: "Photoshop, Illustrator, Figma",
      duration: "5 Oy davomida",
      students: "180 O‘quvchilar",
    },
    {
      title: "Kompyuter savodxonligi",
      description: "Word, Excel, PowerPoint, Internet",
      duration: "2 Oy davomida",
      students: "500 O‘quvchilar",
    },
  ];

  return (
    <section id="courses" className="bg-black border-3 border-lime-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <span className="text-lime-600 text-2xl font-bold"> BIZNING KURSLARIMIZ </span>
          <h2 className="text-4xl text-lime-600 font-bold mt-3"> Mashhur kurslar </h2>
          <p className="text-lime-600 font-bold mt-4"> O‘zingizga mos sevimli kursni tanlang va bugunoq karyerangizni boshlang. </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {courses.map((course) => (
            <CourseCard key={course.title} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
}
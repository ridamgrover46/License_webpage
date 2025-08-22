export default function Lessons() {
  const lessons = [
    {
      title: "Road Test Practice Class",
      desc: "Be fully prepared for your ICBC road test with focused 1-hour sessions.",
      price: "$70 / hour",
    },
    {
      title: "MST Practice Class",
      desc: "Motorcycle Skills Test preparation with licensed instructors.",
      price: "$60 / hour",
    },
    {
      title: "Bike + MST Class Package (Surrey)",
      desc: "Includes bike rental and MST practice session.",
      price: "$150 (Surrey)",
    },
    {
      title: "Bike + Road Test Class Package (Surrey)",
      desc: "Includes bike rental and road test preparation class.",
      price: "$150 (Surrey)",
    },
  ];

  return (
    <section className="py-16 px-6 bg-gray-50 text-center">
      <h2 className="text-4xl font-bold text-blue-600">Driving & Riding Lessons</h2>
      <p className="mt-4 text-lg text-gray-700">
        Choose the right lesson or package that suits your needs.
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {lessons.map((lesson, index) => (
          <div
            key={index}
            className="p-6 bg-white shadow-md rounded-xl hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold text-gray-800">{lesson.title}</h3>
            <p className="mt-3 text-gray-600">{lesson.desc}</p>
            <p className="mt-4 font-bold text-blue-600">{lesson.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

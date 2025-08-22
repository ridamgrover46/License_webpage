import bulletImage from '../assets/bullet.jpg';
export default function About() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-4xl font-bold text-blue-600">
            About Chenab Driving School
          </h2>
          <p className="mt-6 text-lg text-gray-700 leading-relaxed">
            At Chenab Driving School, we believe that safe driving is the key to confident driving.
            Our ICBC-approved instructors are passionate about teaching students of all levels —
            from complete beginners to experienced drivers looking for a refresher.
          </p>

          <p className="mt-4 text-lg text-gray-700 leading-relaxed">
            We also provide motorcycle training and packages that include bike rentals, MST practice,
            and road test preparation. With years of experience and a proven track record, we’ve
            helped hundreds of learners successfully pass their road tests and become responsible
            drivers.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={bulletImage}
            alt="Royal Enfield Bullet Motorcycle"
            className="rounded-xl shadow-lg w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
}

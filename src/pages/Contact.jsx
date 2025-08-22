export default function Contact() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Left: Info */}
        <div>
          <h2 className="text-4xl font-bold text-blue-600">Contact Us</h2>
          <p className="mt-4 text-lg text-gray-700">
            Have questions about our lessons or packages? We’d love to help you!
          </p>

          <div className="mt-8 space-y-4 text-lg">
            <p className="text-gray-800">
              📍 Address: 5781 146a 72 Ave, Surrey, BC V3W 2P4, Canada
            </p>
            <p className="text-gray-800">📞 Phone: +1236-868-7484</p>
            <p className="text-gray-800">📧 Email: Guri42395@gmail.com</p>
          </div>
        </div>

        {/* Right: Google Map */}
        <div>
          <iframe
            title="Chenab Driving School Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2603.927622344152!2d-122.8245!3d49.1329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485d9ac85c55a1b%3A0x2a9f9f85df87aef5!2s5781%20146a%20St%2C%20Surrey%2C%20BC%20V3S%208Z1%2C%20Canada!5e0!3m2!1sen!2sca!4v1700000000001!5m2!1sen!2sca"
            width="100%"
            height="300"
            className="rounded-xl shadow-lg border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  const services = [
    {
      title: "Bike Rental (Surrey)",
      desc: "Rent a bike for your MST or Road Test within Surrey.",
      price: "$100",
    },
    {
      title: "Bike Rental (Outside Surrey)",
      desc: "Bike rental service for areas outside Surrey.",
      price: "$120",
    },
    {
      title: "Full Combo Package",
      desc: "Bike rental + MST class + Road test class.",
      price: "$300",
    },
    {
      title: "Custom Packages",
      desc: "Prices may vary. Call us for more details and availability.",
      price: "📞 236-868-7484",
    },
  ];

  return (
    <section className="py-16 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold mb-10">Our Packages & Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold text-blue-600">{s.title}</h3>
            <p className="mt-3 text-gray-600">{s.desc}</p>
            <p className="mt-4 font-bold text-gray-800">{s.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

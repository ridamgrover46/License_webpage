export default function Pricing() {
    const plans = [
      { title: "Premium", price: "$875", features: ["Classroom", "On-Road Training", "Traffic Classes", "Road Test Prep"], highlight: true },
      { title: "Basic", price: "$749", features: ["Classroom", "On-Road Training"] },
      { title: "Quick", price: "$649", features: ["On-Road Training Only"] },
    ];
  
    return (
      <section className="py-16 text-center bg-white">
        <h2 className="text-3xl font-bold mb-10">Lesson Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
          {plans.map((plan, i) => (
            <div key={i} className={`p-6 rounded-xl shadow-lg ${plan.highlight ? "bg-blue-100 border-2 border-blue-600" : "bg-gray-50"}`}>
              <h3 className="text-2xl font-bold">{plan.title}</h3>
              <p className="text-3xl font-bold mt-4 text-blue-600">{plan.price}</p>
              <ul className="mt-4 space-y-2 text-gray-700">
                {plan.features.map((f, j) => (
                  <li key={j}>✔ {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    );
  }
  
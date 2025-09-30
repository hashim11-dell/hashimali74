// app/page.tsx
export default function PricingPage() {
  const plans = [
    {
      name: "Basic",
      price: "$19/mo",
      features: ["1 User", "5GB Storage", "Email Support"],
      popular: false,
    },
    {
      name: "Pro",
      price: "$49/mo",
      features: ["5 Users", "50GB Storage", "Priority Support"],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$99/mo",
      features: ["Unlimited Users", "500GB Storage", "24/7 Support"],
      popular: false,
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center py-16 px-6">
      <h1 className="text-4xl font-bold text-gray-900 mb-10">
        Pricing Plans
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`rounded-2xl shadow-lg p-8 border transition transform hover:scale-105 bg-white ${
              plan.popular ? "border-indigo-600 shadow-indigo-200" : "border-gray-200"
            }`}
          >
            {plan.popular && (
              <span className="px-3 py-1 bg-indigo-600 text-white text-sm rounded-full">
                Most Popular
              </span>
            )}
            <h2 className="text-2xl font-semibold text-gray-900 mt-4">
              {plan.name}
            </h2>
            <p className="text-4xl font-bold text-indigo-600 mt-4">{plan.price}</p>
            <ul className="mt-6 space-y-3">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center text-gray-700">
                  ✅ <span className="ml-2">{feature}</span>
                </li>
              ))}
            </ul>
            <button
              className={`mt-8 w-full py-3 rounded-xl font-medium transition ${
                plan.popular
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "bg-gray-100 text-gray-900 hover:bg-gray-200"
              }`}
            >
              Choose {plan.name}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

function AIFeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-8 border border-slate-100">

      <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
        <Icon size={30} className="text-blue-600" />
      </div>

      <h3 className="text-2xl font-bold text-slate-900">
        {feature.title}
      </h3>

      <p className="mt-4 text-gray-600 leading-7">
        {feature.description}
      </p>

      <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition">
        Try AI Tool
      </button>

    </div>
  );
}

export default AIFeatureCard;
function AISuggestions() {

  const suggestions = [

    "Improve your React skills",

    "Upload an updated resume",

    "Apply to 5 more internships",

    "Complete your profile"

  ];

  return (

    <div className="bg-white rounded-3xl shadow p-6">

      <h2 className="text-2xl font-bold mb-6">
        AI Suggestions
      </h2>

      <div className="space-y-4">

        {suggestions.map((item) => (

          <div
            key={item}
            className="bg-blue-50 rounded-xl p-4"
          >

            {item}

          </div>

        ))}

      </div>

    </div>

  );
}

export default AISuggestions;
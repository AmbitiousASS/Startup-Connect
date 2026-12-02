function ResumeTips() {

  const tips = [
    "Add Spring Boot to your skills.",
    "Mention measurable project achievements.",
    "Include GitHub repository links.",
    "Add internship experience if available.",
    "Improve project descriptions with action verbs.",
  ];

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">

      <h2 className="text-2xl font-bold">
        AI Suggestions
      </h2>

      <ul className="mt-6 space-y-4">

        {tips.map((tip, index) => (

          <li
            key={index}
            className="bg-blue-50 p-4 rounded-xl"
          >
            ✅ {tip}
          </li>

        ))}

      </ul>

    </div>
  );
}

export default ResumeTips;
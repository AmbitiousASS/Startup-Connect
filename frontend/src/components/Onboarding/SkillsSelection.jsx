import { useState } from "react";
import skills from "../../data/skills";
import { Search, X } from "lucide-react";

function SkillsSelection({
  formData,
  setFormData,
  nextStep,
  prevStep,
}) {
  const [search, setSearch] = useState("");

  const filteredSkills = skills.filter(
    (skill) =>
      skill.toLowerCase().includes(search.toLowerCase()) &&
      !formData.skills.includes(skill)
  );

  const addSkill = (skill) => {
    setFormData({
      ...formData,
      skills: [...formData.skills, skill],
    });

    setSearch("");
  };

  const removeSkill = (skill) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((s) => s !== skill),
    });
  };

  return (
    <div>

      <h2 className="text-3xl font-bold">
        Select Your Skills
      </h2>

      <p className="text-slate-500 mt-2">
        Choose the technologies you know.
      </p>

      {/* Search */}

      <div className="relative mt-8">

        <Search
          size={20}
          className="absolute left-4 top-4 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-xl pl-12 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      {/* Selected Skills */}

      <div className="flex flex-wrap gap-3 mt-6">

        {formData.skills.map((skill) => (

          <div
            key={skill}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full"
          >
            {skill}

            <button onClick={() => removeSkill(skill)}>
              <X size={16} />
            </button>

          </div>

        ))}

      </div>

      {/* Suggestions */}

      <div className="grid md:grid-cols-3 gap-3 mt-8">

        {filteredSkills.slice(0, 12).map((skill) => (

          <button
            key={skill}
            onClick={() => addSkill(skill)}
            className="border rounded-xl py-3 hover:bg-blue-600 hover:text-white transition"
          >
            {skill}
          </button>

        ))}

      </div>

      <div className="flex justify-between mt-10">

        <button
          onClick={prevStep}
          className="border px-8 py-3 rounded-xl hover:bg-slate-100"
        >
          Back
        </button>

        <button
          onClick={nextStep}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
        >
          Next →
        </button>

      </div>

    </div>
  );
}

export default SkillsSelection;
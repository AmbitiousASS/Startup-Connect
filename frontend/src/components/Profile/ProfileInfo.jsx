import {
  Mail,
  Phone,
  GraduationCap,
  MapPin,
  Code,
} from "lucide-react";

function ProfileInfo() {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

      <h2 className="text-2xl font-bold mb-8">
        Profile Information
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="flex items-center gap-4">

          <Mail className="text-blue-600" />

          <div>

            <p className="text-slate-500">
              Email
            </p>

            <h3 className="font-semibold">
              student@email.com
            </h3>

          </div>

        </div>

        <div className="flex items-center gap-4">

          <Phone className="text-blue-600" />

          <div>

            <p className="text-slate-500">
              Phone
            </p>

            <h3 className="font-semibold">
              +91 9876543210
            </h3>

          </div>

        </div>

        <div className="flex items-center gap-4">

          <GraduationCap className="text-blue-600" />

          <div>

            <p className="text-slate-500">
              College
            </p>

            <h3 className="font-semibold">
              GH Raisoni College
            </h3>

          </div>

        </div>

        <div className="flex items-center gap-4">

          <MapPin className="text-blue-600" />

          <div>

            <p className="text-slate-500">
              Location
            </p>

            <h3 className="font-semibold">
              Pune, Maharashtra
            </h3>

          </div>

        </div>

      </div>

      <div className="mt-10">

        <h3 className="text-xl font-bold mb-5">
          Skills
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
            "Java",
            "React",
            "Spring Boot",
            "SQL",
            "DSA",
            "JavaScript",
          ].map((skill) => (

            <span
              key={skill}
              className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full"
            >

              <Code size={16} />

              {skill}

            </span>

          ))}

        </div>

      </div>

    </div>
  );
}

export default ProfileInfo;
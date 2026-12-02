import {
  Building2,
  Calendar,
  CircleCheck,
} from "lucide-react";

function AppliedInternshipCard({ internship }) {

  const status = "Under Review";

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-2xl font-bold">
            {internship.role}
          </h2>

          <p className="text-blue-600 font-semibold mt-2">
            {internship.company}
          </p>

        </div>

        <div className="bg-yellow-100 text-yellow-700 px-5 py-2 rounded-full font-semibold">
          {status}
        </div>

      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-8">

        <div className="flex gap-3 items-center">

          <Building2 />

          {internship.location}

        </div>

        <div className="flex gap-3 items-center">

          <Calendar />

          Applied 2 days ago

        </div>

        <div className="flex gap-3 items-center">

          <CircleCheck className="text-green-600" />

          Resume Submitted

        </div>

      </div>

      <div className="mt-8">

        <div className="w-full bg-slate-200 rounded-full h-3">

          <div className="bg-blue-600 h-3 rounded-full w-1/2"></div>

        </div>

        <div className="flex justify-between mt-3 text-sm text-slate-500">

          <span>Applied</span>

          <span>Under Review</span>

          <span>Interview</span>

          <span>Selected</span>

        </div>

      </div>

    </div>
  );
}

export default AppliedInternshipCard;
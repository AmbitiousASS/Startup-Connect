import {
  Building2,
  Users,
  Globe,
  Calendar,
} from "lucide-react";

function CompanyInfo() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">

      <h2 className="text-2xl font-bold mb-6">
        Company Information
      </h2>

      <div className="space-y-5">

        <div className="flex items-center gap-3">
          <Building2 className="text-blue-600" />
          <div>
            <h3 className="font-semibold">Company</h3>
            <p className="text-slate-600">Zepto</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Calendar className="text-blue-600" />
          <div>
            <h3 className="font-semibold">Founded</h3>
            <p className="text-slate-600">2021</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Users className="text-blue-600" />
          <div>
            <h3 className="font-semibold">Employees</h3>
            <p className="text-slate-600">1000+</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Globe className="text-blue-600" />
          <div>
            <h3 className="font-semibold">Website</h3>

            <a
              href="https://www.zeptonow.com"
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              www.zeptonow.com
            </a>

          </div>
        </div>

      </div>

    </div>
  );
}

export default CompanyInfo;
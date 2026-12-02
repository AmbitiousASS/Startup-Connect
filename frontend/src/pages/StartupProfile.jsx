import {
  Building2,
  Globe,
  MapPin,
  Users,
  Calendar,
} from "lucide-react";

import useStartup from "../hooks/useStartup";

function StartupProfile() {
  const { startup } = useStartup();

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-5xl mx-auto">

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">

          {/* Header */}

          <div className="bg-blue-600 p-8 text-white">

            <div className="flex items-center gap-5">

              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center">

                <Building2 size={40} />

              </div>

              <div>

                <h1 className="text-3xl font-bold">
                  {startup.name}
                </h1>

                <p className="text-blue-100 mt-2">
                  {startup.industry}
                </p>

              </div>

            </div>

          </div>

          {/* Information */}

          <div className="p-8">

            <h2 className="text-2xl font-bold">
              About Startup
            </h2>

            <p className="text-slate-600 leading-7 mt-4">
              {startup.description}
            </p>

            <div className="grid md:grid-cols-2 gap-5 mt-8">

              <div className="border rounded-2xl p-5">

                <div className="flex items-center gap-3">

                  <MapPin className="text-blue-600" />

                  <div>
                    <p className="text-sm text-slate-500">
                      Location
                    </p>

                    <p className="font-semibold">
                      {startup.location}
                    </p>
                  </div>

                </div>

              </div>

              <div className="border rounded-2xl p-5">

                <div className="flex items-center gap-3">

                  <Globe className="text-blue-600" />

                  <div>
                    <p className="text-sm text-slate-500">
                      Website
                    </p>

                    <p className="font-semibold">
                      {startup.website}
                    </p>
                  </div>

                </div>

              </div>

              <div className="border rounded-2xl p-5">

                <div className="flex items-center gap-3">

                  <Users className="text-blue-600" />

                  <div>
                    <p className="text-sm text-slate-500">
                      Employees
                    </p>

                    <p className="font-semibold">
                      {startup.employees}
                    </p>
                  </div>

                </div>

              </div>

              <div className="border rounded-2xl p-5">

                <div className="flex items-center gap-3">

                  <Calendar className="text-blue-600" />

                  <div>
                    <p className="text-sm text-slate-500">
                      Founded
                    </p>

                    <p className="font-semibold">
                      {startup.founded}
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default StartupProfile;
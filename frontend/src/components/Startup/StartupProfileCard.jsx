import { Building2, Mail, MapPin, Globe } from "lucide-react";
import useStartup from "../../hooks/useStartup";

function StartupProfileCard() {
  const { startup } = useStartup();

  return (
    <div className="bg-white rounded-3xl shadow-sm p-8">
      <div className="flex items-center gap-6">

        <div className="h-24 w-24 rounded-full bg-blue-100 flex items-center justify-center">
          <Building2 className="text-blue-600" size={40} />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            {startup.company}
          </h1>

          <p className="text-slate-500 mt-2">
            Founder : {startup.founder}
          </p>
        </div>

      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-8">

        <div className="flex items-center gap-3">
          <Mail className="text-blue-600" />
          <span>{startup.email}</span>
        </div>

        <div className="flex items-center gap-3">
          <MapPin className="text-blue-600" />
          <span>{startup.location}</span>
        </div>

        <div className="flex items-center gap-3">
          <Globe className="text-blue-600" />
          <span>{startup.website}</span>
        </div>

      </div>

    </div>
  );
}

export default StartupProfileCard;
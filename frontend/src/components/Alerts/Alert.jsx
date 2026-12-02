import { Bell, CheckCircle, Briefcase, Brain } from "lucide-react";

function Alert({ alert }) {

  const getIcon = () => {

    if (alert.type === "success")
      return <CheckCircle className="text-green-600" />;

    if (alert.type === "info")
      return <Briefcase className="text-blue-600" />;

    if (alert.type === "ai")
      return <Brain className="text-purple-600" />;

    return <Bell className="text-slate-600" />;
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-xl transition">

      <div className="flex gap-5">

        <div className="bg-slate-100 p-4 rounded-full h-fit">

          {getIcon()}

        </div>

        <div className="flex-1">

          <h2 className="text-xl font-bold">
            {alert.title}
          </h2>

          <p className="text-slate-600 mt-2">
            {alert.message}
          </p>

          <p className="text-sm text-slate-400 mt-4">
            {alert.time}
          </p>

        </div>

      </div>

    </div>
  );
}

export default Alert;
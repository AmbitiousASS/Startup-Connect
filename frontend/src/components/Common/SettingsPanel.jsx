import { Moon, Bell, Shield, User } from "lucide-react";

function SettingsPanel() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border p-8">

        <h1 className="text-4xl font-bold mb-8">
          Settings
        </h1>

        <div className="space-y-6">

          <div className="flex justify-between items-center border-b pb-5">
            <div className="flex items-center gap-3">
              <User />
              Profile Visibility
            </div>

            <input type="checkbox" defaultChecked />
          </div>

          <div className="flex justify-between items-center border-b pb-5">
            <div className="flex items-center gap-3">
              <Bell />
              Email Notifications
            </div>

            <input type="checkbox" defaultChecked />
          </div>

          <div className="flex justify-between items-center border-b pb-5">
            <div className="flex items-center gap-3">
              <Moon />
              Dark Mode
            </div>

            <input type="checkbox" />
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Shield />
              Two-Factor Authentication
            </div>

            <input type="checkbox" />
          </div>

        </div>

      </div>
    </div>
  );
}

export default SettingsPanel;
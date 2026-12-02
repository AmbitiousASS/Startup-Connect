import { useState } from "react";
import { Lock } from "lucide-react";
import AuthLayout from "./AuthLayout";
import AuthBanner from "./AuthBanner";
import AuthInput from "./AuthInput";

function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }

    alert("Password Updated Successfully");
  }

  return (
    <AuthLayout
      left={<AuthBanner />}
      right={
        <>
          <h2 className="text-3xl font-bold">
            Reset Password
          </h2>

          <p className="text-slate-500 mt-3 mb-8">
            Create your new password.
          </p>

          <form onSubmit={handleSubmit}>

            <AuthInput
              label="New Password"
              name="password"
              type="password"
              icon={Lock}
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

            <AuthInput
              label="Confirm Password"
              name="confirm"
              type="password"
              icon={Lock}
              value={confirm}
              onChange={(e) =>
                setConfirm(e.target.value)
              }
              required
            />

            <button
              type="submit"
              className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
            >
              Reset Password
            </button>

          </form>
        </>
      }
    />
  );
}

export default ResetPasswordForm;
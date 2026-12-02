import { useState } from "react";
import { Mail } from "lucide-react";
import AuthLayout from "./AuthLayout";
import AuthBanner from "./AuthBanner";
import AuthInput from "./AuthInput";

function ForgotPasswordForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    alert(
      `Password reset link has been sent to ${email}`
    );
  }

  return (
    <AuthLayout
      left={<AuthBanner />}
      right={
        <>
          <h2 className="text-3xl font-bold">
            Forgot Password
          </h2>

          <p className="text-slate-500 mt-3 mb-8">
            Enter your registered email.
          </p>

          <form onSubmit={handleSubmit}>

            <AuthInput
              label="Email"
              name="email"
              type="email"
              icon={Mail}
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="Enter email"
              required
            />

            <button
              type="submit"
              className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
            >
              Send Reset Link
            </button>

          </form>
        </>
      }
    />
  );
}

export default ForgotPasswordForm;
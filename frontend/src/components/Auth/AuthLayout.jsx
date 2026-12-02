function AuthLayout({ left, right }) {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-100">

      <div className="max-w-7xl mx-auto min-h-screen grid lg:grid-cols-2">

        {/* Left */}

        <div className="hidden lg:flex items-center justify-center px-12">
          {left}
        </div>

        {/* Right */}

        <div className="flex items-center justify-center px-6 py-12">

          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-10 border border-slate-100">

            {right}

          </div>

        </div>

      </div>

    </div>
  );
}

export default AuthLayout;
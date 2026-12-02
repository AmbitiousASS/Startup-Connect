function PasswordStrength({ password }) {
  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  const colors = [
    "bg-gray-200",
    "bg-red-500",
    "bg-yellow-500",
    "bg-blue-500",
    "bg-green-500",
  ];

  const labels = [
    "",
    "Weak",
    "Fair",
    "Good",
    "Strong",
  ];

  return (
    <div className="mt-3">

      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">

        <div
          className={`h-full ${colors[strength]} transition-all duration-500`}
          style={{
            width: `${strength * 25}%`,
          }}
        ></div>

      </div>

      {password.length > 0 && (
        <p className="text-sm mt-2 font-medium text-slate-600">
          Password Strength : {labels[strength]}
        </p>
      )}

    </div>
  );
}

export default PasswordStrength;
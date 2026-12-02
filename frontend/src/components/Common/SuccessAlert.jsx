function SuccessAlert({ message }) {
  return (
    <div className="mb-6 rounded-2xl border border-green-200 bg-green-50 p-4">
      <p className="font-semibold text-green-700">
        ✅ {message}
      </p>
    </div>
  );
}

export default SuccessAlert;
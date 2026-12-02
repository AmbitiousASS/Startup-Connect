function ProfileCompletion() {

  const percentage = 75;

  return (

    <div className="bg-white rounded-3xl shadow p-6">

      <h2 className="text-2xl font-bold">
        Profile Completion
      </h2>

      <div className="mt-6">

        <div className="w-full bg-slate-200 rounded-full h-4">

          <div
            className="bg-blue-600 h-4 rounded-full"
            style={{ width: `${percentage}%` }}
          />

        </div>

        <p className="mt-4 text-slate-600">

          {percentage}% Completed

        </p>

      </div>

    </div>

  );
}

export default ProfileCompletion;
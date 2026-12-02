import { Check } from "lucide-react";

function ProgressStepper({ currentStep }) {
  const steps = [
    "Personal",
    "Academic",
    "Skills",
    "Resume",
    "Profile",
  ];

  return (
    <div className="w-full">

      <div className="flex justify-between items-center">

        {steps.map((step, index) => {

          const stepNumber = index + 1;

          return (

            <div
              key={step}
              className="flex-1 flex items-center"
            >

              <div className="flex flex-col items-center">

                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all
                  ${
                    currentStep > stepNumber
                      ? "bg-green-500 text-white"
                      : currentStep === stepNumber
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >

                  {currentStep > stepNumber ? (
                    <Check size={20} />
                  ) : (
                    stepNumber
                  )}

                </div>

                <p className="mt-2 text-sm text-slate-600">
                  {step}
                </p>

              </div>

              {index !== steps.length - 1 && (

                <div
                  className={`flex-1 h-1 mx-3 rounded-full
                  ${
                    currentStep > stepNumber
                      ? "bg-green-500"
                      : "bg-slate-200"
                  }`}
                />

              )}

            </div>

          );

        })}

      </div>

    </div>
  );
}

export default ProgressStepper;
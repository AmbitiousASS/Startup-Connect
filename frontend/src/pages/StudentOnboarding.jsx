import { useState } from "react";
import ProgressStepper from "../components/Onboarding/ProgressStepper";
import PersonalInfoForm from "../components/Onboarding/PersonalInfoForm";
import AcademicInfoForm from "../components/Onboarding/AcademicInfoForm";
import SkillsSelection from "../components/Onboarding/SkillsSelection";
import ResumeUploadStep from "../components/Onboarding/ResumeUploadStep";
function StudentOnboarding() {

  const [step, setStep] = useState(1);

 const [formData, setFormData] = useState({
  fullName: "",
  email: "",
  phone: "",

  degree: "",
  branch: "",
  graduationYear: "",
  cgpa: "",
  skills: [],
  resume: null,
});
  const prevStep = () => {
      setStep(step - 1);
    };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => {
    setStep(step + 1);
  };


  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-10">

      <div className="bg-white rounded-3xl shadow-xl w-full max-w-5xl p-10">

        <h1 className="text-4xl font-bold">
          Complete Your Profile
        </h1>

        <p className="text-slate-500 mt-2">
          Help us personalize internship recommendations.
        </p>

        <div className="mt-10">
          <ProgressStepper currentStep={step} />
        </div>

        <div className="mt-12">

          {step === 1 && (
            <PersonalInfoForm
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
            />
          )}

         {step === 2 && (
  <AcademicInfoForm
    formData={formData}
    handleChange={handleChange}
    nextStep={nextStep}
    prevStep={prevStep}
  />
)}
{step === 3 && (
  <SkillsSelection
    formData={formData}
    setFormData={setFormData}
    nextStep={nextStep}
    prevStep={prevStep}
  />
)}
{step === 4 && (
  <ResumeUploadStep
    formData={formData}
    setFormData={setFormData}
    nextStep={nextStep}
    prevStep={prevStep}
  />
)}
{step === 5 && (

<div className="text-center py-24">

<h2 className="text-5xl">
🎉
</h2>

<h2 className="text-4xl font-bold mt-6">
Profile Completed
</h2>

<p className="text-slate-500 mt-4">
You're ready to discover AI-powered internship recommendations.
</p>

<button
className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-semibold"
>
Go to Dashboard
</button>

</div>

)}

        </div>

      </div>

    </div>
  );
}

export default StudentOnboarding;
"use client";
import React, { FormEvent, useEffect, useState } from "react";
import Logo from "@/components/Logo";
import TextInput from "@/components/TextInput";
import { CircularProgress } from "@mui/material";
import OutsideBackground from "@/components/Background/OutsideBackground";
import Footer from "@/components/Footer";
import { useRouter, useSearchParams } from "next/navigation";
import { hasNumberLetter, hasSpecialCharacter, hasUpperCase, validateEmail } from "@/utils/validator";
import { toast } from "@/components/Toast";
import { Apis } from "@/api";
import { Lock } from "@mui/icons-material";
import Stepper from "@/components/Stepper";

export default function ResetPassword() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState(0);
  const [stepLabel, setStepLabel] = useState("Use 8 or more characters with a mix of letters, numbers & symbols.");

  useEffect(() => {
    let newStep = 0;

    // if (hasSpecialCharacter(password)) {
    //   newStep++;
    // } else {
    //   setStepLabel("Use special characters such as £$%^&*@~")
    // }
    if (hasUpperCase(password)) {
      newStep++;
    } else {
      setStepLabel("Use uppercase characters")
    }
    if (hasNumberLetter(password)) {
      newStep++;
    } else {
      setStepLabel("Use characters with a mix of letters and numbers")
    }
    if (password.length >= 8) {
      newStep++;
    } else {
      setStepLabel("Use 8 or more characters with a mix of letters, numbers & symbols.")
    }
    if (newStep >= 3) {
      setStepLabel("");
    }

    setStep(newStep);
  }, [password]);

  const handleReset = async (event: FormEvent) => {
    event.preventDefault();

    if (!token) {
      toast.notify("Reset URL is not correct.");
      return;
    }

    // validation
    if (password.length < 8 || !hasNumberLetter(password) || !hasUpperCase(password)) {
      toast.notify("Use 8 or more characters with a mix of letters, numbers & uppercase letter.");
      return;
    }

    setSubmitting(true);

    const res = await Apis.confirmResetPassword(token, password);
    if (res.success) {
      toast.notify("Password changed successfully!");
      router.replace("/");
    } else {
      toast.notify(res.error_message, { type: "error" });
    }
    setSubmitting(false);
  }

  return (
      <main className="lg:p-12 md:p-8 p-4 min-h-screen flex items-center justify-center">
        <div className="relative w-full max-w-[1400px]">
          <div className="bg-white xl:w-5/12 w-full h-full rounded-2xl lg:px-10 md:px-6 py-8 px-4">
            <div>
              <Logo/>
            </div>
            <div className="py-8 max-w-[560px] mx-auto xl:mx-0 mt-32 text-center lg:pr-10 md:pr-6 pr-4">
              <form onSubmit={handleReset}>
                <div className="mt-4">
                  <label className="font-bold text-3xl">Reset Your Password</label>
                  <div className="text-gray-400 mt-2">Please enter your new password</div>
                </div>
                <div className="mt-8">
                  <TextInput value={password} onChange={setPassword}
                             placeholder={"Password"}
                             id="password" prefix={<Lock/>}
type="password" required/>
                </div>
                <div className="mt-2">
                  <Stepper step={step} label={stepLabel}/>
                </div>
                <div className="mt-8">
                  <button
                      type="submit"
                      className="w-full flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-md px-5 py-4 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                  >
                    {submitting ? (
                        <CircularProgress
                            size={24}
                            disableShrink
                            sx={{color: "white"}}
                        />
                    ) : (
                        "Change"
                    )}
                  </button>
                </div>
              </form>
            </div>
            <div className="mt-40">
              <Footer />
            </div>
          </div>
          <div className="absolute xl:w-7/12 h-full right-8 -top-8 hidden xl:block">
            <OutsideBackground/>
          </div>
        </div>
      </main>
  )
}

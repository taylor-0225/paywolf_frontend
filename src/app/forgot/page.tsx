"use client";
import { FormEvent, useState } from "react";
import Logo from "@/components/Logo";
import TextInput from "@/components/TextInput";
import { CircularProgress } from "@mui/material";
import OutsideBackground from "@/components/Background/OutsideBackground";
import Footer from "@/components/Footer";
import { useRouter } from "next/navigation";
import { validateEmail } from "@/utils/validator";
import { toast } from "@/components/Toast";
import { Apis } from "@/api";

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleForgot = async (event: FormEvent) => {
    event.preventDefault();

    // validation
    if (!validateEmail(email)) {
      toast.notify("Please input valid Email");
      return;
    }

    setSubmitting(true);

    const res = await Apis.resetPassword(email.trim().toLowerCase());
    if (res.success) {
      if (res.data.success) {
        toast.notify("We just sent email. Please check!");
      } else {
        toast.notify("Something wrong!. Please try later!", { type: "error" });
      }
    } else {
      toast.notify(res.error_message, { type: "error" });
    }
    setSubmitting(false);
  }

  return (
      <main className="lg:p-12 md:p-8 p-4 min-h-screen flex items-center justify-center">
        <div className="relative w-full max-w-[1400px]">
          <div className="bg-white xl:w-5/12 w-full h-full rounded-2xl lg:px-10 md:px-8 py-8 px-4">
            <div>
              <Logo/>
            </div>
            <div className="py-8 max-w-[560px] mx-auto xl:mx-0 mt-32 text-center lg:pr-10 md:pr-6 pr-4">
              <form onSubmit={handleForgot}>
                <div className="mt-4">
                  <label className="font-bold text-3xl">Forgot Password ?</label>
                  <div className="text-gray-400 mt-2">Enter your email to reset your password.</div>
                </div>
                <div className="mt-8">
                  <TextInput value={email} onChange={setEmail}
placeholder={"Please enter your email address"}
                             id="email" required />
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
                        "Submit"
                    )}
                  </button>
                  <button
                      type="button"
                      className="mt-4 w-full flex items-center justify-center text-gray-700 bg-white hover:bg-gray-100 focus:ring-2 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-md px-5 py-4 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                      onClick={() => router.replace("/")}
                  >
                    Back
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

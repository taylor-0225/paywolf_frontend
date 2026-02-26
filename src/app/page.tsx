"use client";
import React, {FormEvent, useEffect, useRef, useState} from "react";
import Logo from "@/components/Logo";
import TextInput from "@/components/TextInput";
import {Email, Lock} from "@mui/icons-material";
import {useRouter} from 'next/navigation'
import {Box, CircularProgress, LinearProgress} from "@mui/material";
import OutsideBackground from "@/components/Background/OutsideBackground";
import {validateEmail} from "@/utils/validator";
import {toast} from "@/components/Toast";
import Footer from "@/components/Footer";
import {Apis} from "@/api";
import {useAuthContext} from "@/auth/context";
import OAuth from "@/components/OAuth";
import {GOOGLE_CLIENT_ID, RECAPCHA_SITE_KEY} from "@/config";
import {GoogleOAuthProvider} from "@react-oauth/google";
import ReCAPTCHA from "react-google-recaptcha";

export default function Login() {
    const router = useRouter();
    const recaptchaRef = useRef<any>(null);
    const {loading, user, isAdmin, setUserInfo} = useAuthContext();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (user) {
            if (isAdmin) {
                router.replace("/admin");
            } else {
                router.replace("/dashboard");
            }
        }
    }, [user, isAdmin]);

    const handleLogin = async (event: FormEvent) => {
        event.preventDefault();

        // validation
        if (!validateEmail(email)) {
            toast.notify("Please input valid Email");
            return;
        }

        const captchaValue = recaptchaRef.current.getValue();
        if (!captchaValue) {
            toast.notify("Please verify the reCAPTCHA!");
            return;
        } else {
            setSubmitting(true);

            const response = await Apis.signIn(email.toLowerCase(), password, captchaValue);
            if (response.success) {
                // Login successful, save token to localStorage or handle as needed
                setUserInfo(response.data);
            } else {
                setSubmitting(false);
                toast.notify(response.error_message, {type: "error"});
                recaptchaRef.current.reset();
            }
        }
    }

    if (loading) {
        return (
            <Box sx={{width: '100%'}}>
                <LinearProgress/>
            </Box>
        );
    }

    return (
        <main className="lg:p-12 md:p-8 p-4 min-h-screen flex items-center justify-center">
            <div className="relative w-full max-w-[1200px]">
                <div className="bg-white xl:w-5/12 w-full h-full rounded-2xl lg:px-8 md:p-6 sm:p-4 px-4 py-2">
                    <div className="max-w-[560px] mx-auto xl:mx-0 lg:pr-8 md:pr-6 sm:pr-4">
                        <div>
                            <Logo/>
                        </div>
                        <form onSubmit={handleLogin} className="mt-12 pl-2">
                            <div>
                                <label className="font-bold md:text-3xl text-2xl">Login to your account</label>
                            </div>
                            <div className="md:mt-6 mt-2">
                                <TextInput label="Your Email" value={email}
                                           onChange={setEmail}
                                           placeholder={"Your Email"}
                                           id="email" prefix={<Email/>}
                                           required/>
                            </div>
                            <div className="md:mt-6 mt-2">
                                <TextInput label="Password" value={password}
                                           onChange={setPassword}
                                           placeholder={"Password"}
                                           id="password" prefix={<Lock/>}
                                           type="password" required/>
                            </div>
                            <div className="flex justify-between mt-4">
                                <div className="flex items-center h-5">
                                    <input
                                        id="remember"
                                        type="checkbox"
                                        value=""
                                        className="w-4 h-4 border border-gray-300 rounded-lg bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                                    />
                                    <label
                                        htmlFor="remember"
                                        className="ml-2 text-sm font-medium text-black-100 dark:text-white"
                                    >
                                        Keep me signed in
                                    </label>
                                </div>
                                <div
                                    className="ml-2 text-sm font-medium text-black-100 dark:text-white cursor-pointer"
                                    onClick={() => {
                                        router.replace("/forgot");
                                    }}
                                >
                                    Forgot password?
                                </div>
                            </div>
                            <div className="md:mt-6 mt-2">
                                <ReCAPTCHA
                                    ref={recaptchaRef}
                                    sitekey={RECAPCHA_SITE_KEY}
                                />
                            </div>
                            <div className="mt-6">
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
                                        "Login"
                                    )}
                                </button>
                            </div>

                            <div className="mt-4">
                                <label className="font-bold">or continue with open account</label>
                            </div>

                            <div className="mt-4">
                                <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                                    <OAuth/>
                                </GoogleOAuthProvider>
                            </div>

                            <div className="mt-4">
                                <label className="text-[#99B2C6] font-bold">Not registered yet? <a
                                    className="text-black-100" href="/register">Sign Up Now</a></label>
                            </div>

                            <div className="md:mt-48 md:mb-8 mt-12 mb-4">
                                <Footer/>
                            </div>
                        </form>
                    </div>
                </div>
                <div className="absolute xl:w-7/12 h-full right-8 -top-8 hidden xl:block">
                    <OutsideBackground/>
                </div>
            </div>
        </main>
    )
}

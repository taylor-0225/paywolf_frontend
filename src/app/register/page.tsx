"use client";
import React, {FormEvent, useEffect, useState} from "react";
import TextInput from "@/components/TextInput";
import {Email, Lock} from "@mui/icons-material";
import {Box, CircularProgress, FormControlLabel, LinearProgress, Radio, RadioGroup} from "@mui/material";
import Logo from "@/components/Logo";
import OutsideBackground from "@/components/Background/OutsideBackground";
import Stepper from "@/components/Stepper";
import Footer from "@/components/Footer";
import {hasNumberLetter, hasUpperCase, validateEmail} from "@/utils/validator";
import {toast} from "@/components/Toast";
import {useRouter} from "next/navigation";
import {useAuthContext} from "@/auth/context";
import {Apis} from "@/api";
import {CustomerType} from "@/types";
import MuiPhoneNumber from "material-ui-phone-number";
import {GoogleOAuthProvider} from "@react-oauth/google";
import {GOOGLE_CLIENT_ID} from "@/config";
import OAuth from "@/components/OAuth";

export default function Register() {
    const router = useRouter();
    const {loading, user, isAdmin, setUserInfo} = useAuthContext();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [step, setStep] = useState(0);
    const [stepLabel, setStepLabel] = useState("Use 8 or more characters with a mix of letters, numbers & symbols.");
    const [companyName, setCompanyName] = useState("");
    const [companyAddress, setCompanyAddress] = useState("");
    const [website, setWebsite] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [companyRegistrationNumber, setCompanyRegistrationNumber] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [registerStep, setRegisterStep] = useState(0);
    const [customerType, setCustomerType] = useState(CustomerType.Individual);
    const [phone, setPhone] = useState("");
    const [vatId, setVatID] = useState("");

    useEffect(() => {
        if (user) {
            if (isAdmin) {
                router.replace("/admin");
            } else {
                router.replace("/dashboard");
            }
        }
    }, [user, isAdmin]);

    useEffect(() => {
        let newStep = 0;

        // if (hasSpecialCharacter(password)) {
        //     newStep++;
        // } else {
        //     setStepLabel("Use special characters such as £$%^&*@~")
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

    const handleRegister = async (event: FormEvent) => {
        event.preventDefault();

        if (registerStep == 0) {
            // validation
            if (!validateEmail(email)) {
                toast.notify("Please input valid Email");
                return;
            }

            if (step != 3) {
                toast.notify("Please input strong password");
                return;
            }

            if (password != confirmPassword) {
                toast.notify("Please input same confirm password");
                return;
            }
            setRegisterStep(registerStep + 1);
            return;
        }

        let payload: any = { firstName, lastName, email: email.toLowerCase(), password, customerType };
        if (!firstName) {
            toast.notify("Please input first name");
            return;
        }

        if (!lastName) {
            toast.notify("Please input last name");
            return;
        }

        if (customerType == CustomerType.Company) {
            if (!companyName) {
                toast.notify("Please input company name");
                return;
            }

            if (!companyRegistrationNumber) {
                toast.notify("Please input company registration number");
                return;
            }

            if (!companyAddress) {
                toast.notify("Please input company name");
                return;
            }

            if (!website) {
                toast.notify("Please input website");
                return;
            }
            payload = {
                ...payload, companyRegistrationNumber, companyName, companyAddress, website
            };
        } else {
            payload = {
                ...payload, phone, vatId
            };
        }

        setSubmitting(true);

        const res = await Apis.register(payload);
        if (res.success) {
            setUserInfo(res.data);
        } else {
            toast.notify(res.error_message);
        }
        setSubmitting(false);
    }

    if (loading) {
        return (
            <Box sx={{width: '100%'}}>
                <LinearProgress/>
            </Box>
        );
    }

    return (
        <main className="p-4 min-h-screen flex items-center justify-center">
            <div className="relative w-full max-w-[1400px]">
                <div className="bg-white xl:w-5/12 w-full h-full rounded-2xl lg:px-12 md:p-8 sm:p-4 px-4 py-2">
                    <div className="max-w-[560px] mx-auto xl:mx-0 lg:pr-8 md:pr-6 sm:pr-4">
                        <div>
                            <Logo/>
                        </div>
                        <form onSubmit={handleRegister} className="md:pl-8 mt-12 pl-0">
                            <div>
                                <label className="font-bold md:text-3xl text-2xl">Sign Up</label>
                            </div>
                            {
                                registerStep == 0 ?
                                    <>
                                        <div className="md:mt-6 mt-2 flex align-bottom gap-4">
                                            <TextInput label="Your Email"
                                                       value={email}
                                                       onChange={setEmail}
                                                       placeholder="Your Email"
                                                       id="email"
                                                       prefix={<Email/>}
                                                       required/>
                                        </div>
                                        <div className="md:mt-6 mt-2">
                                            <TextInput label="Password" value={password}
                                                       onChange={setPassword}
                                                       placeholder="Password"
                                                       id="password" prefix={<Lock/>}
                                                       type="password" required/>
                                        </div>
                                        <div className="md:mt-6 mt-2">
                                            <Stepper step={step} label={stepLabel}/>
                                        </div>
                                        <div className="md:mt-6 mt-2">
                                            <TextInput value={confirmPassword} onChange={setConfirmPassword}
                                                       placeholder={"Repeat Password"}
                                                       id="repeat-password" prefix={<Lock/>}
                                                       type="password" required/>
                                        </div>
                                        <RadioGroup
                                            row
                                            className="md:mt-6 mt-2"
                                            value={customerType}
                                            onChange={(event, value) => { setCustomerType(value as CustomerType); }}
                                            name="customer-type"
                                        >
                                            <FormControlLabel value={CustomerType.Individual} control={<Radio />} label="Individual" />
                                            <FormControlLabel value={CustomerType.Company} control={<Radio />} label="Company" />
                                        </RadioGroup>
                                    </> :
                                    <>
                                        <div className="md:mt-6 mt-2 flex align-bottom gap-4">
                                            <TextInput label="First Name"
                                                       placeholder="First Name"
                                                       value={firstName}
                                                       onChange={setFirstName}
                                                       required
                                                       id="first-name"/>
                                            <TextInput label="Last Name"
                                                       placeholder="Last Name"
                                                       value={lastName}
                                                       onChange={setLastName}
                                                       required
                                                       id="last-name"/>
                                        </div>
                                        {
                                            customerType == CustomerType.Company ?
                                                <div className="mt-2">
                                                    <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}
                                                           htmlFor="comapny_name">
                                                        Company Details <span className="text-red">*</span>
                                                    </label>
                                                    <div className="mt-2">
                                                        <TextInput placeholder="Company Legal Name" value={companyName} onChange={setCompanyName}
                                                                   required={false} id="company_name"/>
                                                    </div>
                                                    <div className="mt-2">
                                                        <TextInput placeholder="Company Registration Number" value={companyRegistrationNumber} onChange={setCompanyRegistrationNumber}
                                                                   required={false} id="company_registration_number"/>
                                                    </div>
                                                    <div className="mt-2">
                                                        <TextInput placeholder="Company Address" value={companyAddress} onChange={setCompanyAddress}
                                                                   required={false} id="company_address"/>
                                                    </div>
                                                    <div className="mt-2">
                                                        <TextInput placeholder="Website" value={website} onChange={setWebsite}
                                                                   required={false} id="website"/>
                                                    </div>
                                                </div>
                                                :
                                                <div className="mt-2">
                                                    <div className="mt-2">
                                                        <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black"}}
                                                               htmlFor="phone">
                                                            Phone Number
                                                        </label>
                                                        <div className="w-full mt-1 bg-[#FAFAFA] px-4 py-1 rounded-[8px]">
                                                            <MuiPhoneNumber className="custom-phone w-full" id="phone"
                                                                            required={false}
                                                                            defaultCountry={'gb'}
                                                                            onChange={(value) => setPhone(value as string)}/>
                                                        </div>
                                                    </div>

                                                    <div className="mt-2">
                                                        <TextInput placeholder="VAT ID" label="VAT ID" value={vatId} onChange={setVatID}
                                                                   required={false} id="vat-id"/>
                                                    </div>
                                                </div>
                                        }
                                    </>
                            }
                            <div className="flex items-start mt-2">
                                <div className="flex items-center h-5">
                                    <input
                                        id="agree"
                                        type="checkbox"
                                        value=""
                                        className="w-4 h-4 border border-gray-300 rounded-lg bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                                        required
                                    />
                                </div>
                                <label
                                    htmlFor="agree"
                                    className="ml-2 text-sm font-medium text-gray-400 dark:text-gray-300"
                                    style={{lineHeight: "20px"}}
                                >
                                    I Accept The {" "}
                                    <a
                                        href="https://paywolf.io/terms-and-conditions/"
                                        className="text-blue-600 hover:underline dark:text-blue-500"
                                    >
                                        Term & Conditions
                                    </a>
                                </label>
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
                                    ) : registerStep == 0 ? "Next" : "Sign Up"}
                                </button>
                            </div>
                            <div className="mt-4">
                                <label className="font-bold">or continue with open account</label>
                            </div>

                            <div className="mt-2">
                                <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                                    <OAuth signup/>
                                </GoogleOAuthProvider>
                            </div>
                            <div className="mt-4">
                                <label className="text-[#99B2C6] font-bold">Already Have an Account? <a
                                    className="text-black-100" href="/">Log In</a></label>
                            </div>
                        </form>

                        <div className="md:mt-36 md:mb-8 mt-12 mb-4">
                            <Footer/>
                        </div>
                    </div>
                </div>
                <div className="absolute xl:w-7/12 h-full right-8 -top-8 hidden xl:block">
                    <OutsideBackground/>
                </div>
            </div>
        </main>
    )
}

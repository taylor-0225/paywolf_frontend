"use client"
import React from "react";
import { FACEBOOK_APP_ID } from "@/config";
import { useGoogleLogin } from "@react-oauth/google";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";
import { useAuthContext } from "@/auth/context";
import FacebookLogin from '@greatsumini/react-facebook-login';

export default function OAuth({ signup }: { signup?: boolean }) {
    const { setUserInfo } = useAuthContext();
    const signInWithGoogle = useGoogleLogin({
        onSuccess: response => {
            // console.log('user', response);
            Apis.signInWithGoogle(response.access_token).then(res => {
                if (res.success) {
                    // Login successful, save token to localStorage or handle as needed
                    setUserInfo(res.data);
                } else {
                    toast.notify(res.error_message, {type: "error"});
                }
            })
        }
    })

    const signInWithFacebook = (accessToken: string) => {
        Apis.signInWithFacebook(accessToken).then(res => {
            if (res.success) {
                // Login successful, save token to localStorage or handle as needed
                setUserInfo(res.data);
            } else {
                toast.notify(res.error_message, {type: "error"});
            }
        })
    }

    console.log(FACEBOOK_APP_ID);
    return (
        <div className="sm:flex justify-between items-center gap-2">
            <FacebookLogin
                appId={FACEBOOK_APP_ID}
                render={({onClick}) => (
                    <button
                        type="button"
                        className="flex items-center w-full md:mb-4 mb-2 justify-center text-gray-900 hover:bg-gray-100 focus:ring-2 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 border-gray-200 border-[0.5px]"
                        onClick={onClick}
                    >
                        <img
                            alt="apple"
                            width={24}
                            height={24}
                            src="/static/icons/facebook.png"
                        />
                        <span className="ml-2">{signup ? "Sign up with Facebook" : "Sign in with Facebook"}</span>
                    </button>
                )}
                onSuccess={(res) => {
                    console.log(res);
                    if (res.accessToken) {
                        signInWithFacebook(res.accessToken);
                    }
                }}
            />
            <button
                type="button"
                className="flex items-center w-full md:mb-4 mb-2 justify-center text-gray-900 hover:bg-gray-100 focus:ring-2 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 border-gray-200 border-[0.5px]"
                onClick={() => signInWithGoogle()}
            >
                <img
                    alt="google"
                    width={24}
                    height={24}
                    src="/static/icons/google.png"
                />
                <span className="ml-2">{signup ? "Sign up with Google" : "Sign in with Google"}</span>
            </button>
        </div>
    );
}
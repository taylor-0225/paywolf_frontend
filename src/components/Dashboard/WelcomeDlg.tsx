import React, { useState } from "react";
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";
import { Close } from "@mui/icons-material";
import { ScrapePlatformEnum, ScrapePlatformType } from "@/types";
import { toast } from "@/components/Toast";
import CheckIcon from "@/assets/svg/check.svg";
import { Apis } from "@/api";
import { useRouter } from "next/navigation";

interface Props {
    name: string;
    onClose: () => void;
}

export default function WelcomeDlg({name, onClose}: Props) {
    return (
        <Dialog open={true} maxWidth="md" fullWidth>
            <DialogContent className="px-4 py-3 md:px-8 md:py-6">
                <div className="flex justify-between items-center">
                    <DialogTitle className="font-quicksand text-2xl md:text-3xl font-bold">
                        Hello {name} 👋
                    </DialogTitle>
                    <IconButton
                        aria-label="close"
                        onClick={onClose}
                    >
                        <Close/>
                    </IconButton>
                </div>
                <div className="text-center mt-8">
                    <div className="font-quicksand text-lg md:text-xl font-bold">You're almost there! Just a few steps and you'll be generating your first Prospects</div>
                    <div className="font-quicksand text-md md:text-lg font-bold text-bluedeep mt-2">Please accomplish this step  in order to get started</div>
                    <div className="my-12 font-quicksand text-lg md:text-xl font-bold">🚀 Get Started with Paywolf</div>
                    <div className="text-left max-w-md mx-auto">
                        <div className="flex items-center gap-4 my-6">
                            <div className=""><CheckIcon /></div>
                            <div className="font-quicksand text-lg md:text-xl font-bold">Connect Your Linkedin Profile</div>
                        </div>
                        <div className="flex items-center gap-4 my-6">
                            <div className=""><CheckIcon /></div>
                            <div className="font-quicksand text-lg md:text-xl font-bold">Fetch Your First Leads List</div>
                        </div>
                        <div className="flex items-center gap-4 my-6">
                            <div className=""><CheckIcon /></div>
                            <div className="font-quicksand text-lg md:text-xl font-bold">Enrich and Run Your First Campaigns</div>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4 mt-24 justify-end">
                    <button
                        type="button"
                        className="flex items-center justify-center text-bluedeep hover:bg-gray-100 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl md:px-16 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                        onClick={onClose}
                    >
                        Close
                    </button>
                    <button
                        type="button"
                        className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 md:px-16 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                        onClick={onClose}
                    >
                        Done
                    </button>
                </div>
            </DialogContent>
        </Dialog>)
}
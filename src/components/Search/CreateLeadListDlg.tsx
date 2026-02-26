import React, {useState} from "react";
import {CircularProgress, Dialog, DialogContent, DialogTitle, IconButton} from "@mui/material";
import {Close} from "@mui/icons-material";
import TextInput from "@/components/TextInput";
import PlatformSelect from "@/components/Result/PlatformSelect";
import {ScrapePlatformEnum, ScrapePlatformType, SearchTypeEnum} from "@/types";
import CountrySelect from "@/components/Result/CountrySelect";
import {toast} from "@/components/Toast";
import RegionSelect from "@/components/Result/RegionSelect";
import {Apis} from "@/api";
import {useRouter} from "next/navigation";
import SearchTypeSelect from "@/components/Result/SearchTypeSelect";

interface Props {
    onClose: (name: string | null) => void;
}

export default function CreateLeadListDlg({onClose}: Props) {
    const [name, setName] = useState("");

    const onCreate = async () => {
        if (!name || name.trim().length < 1) {
            toast.notify("Please input name");
            return;
        }

        onClose(name);
    }

    return (
        <Dialog onClose={() => onClose(null)} open={true} maxWidth="sm" fullWidth>
            <div className="flex justify-between items-center">
                <DialogTitle className="font-quicksand text-3xl md:text-4xl font-bold px-4 md:px-8 py-4">
                    Create Lead List
                </DialogTitle>
                <IconButton
                    aria-label="close"
                    onClick={() => onClose(null)}
                    sx={{ padding: '20px' }}
                >
                    <Close/>
                </IconButton>
            </div>
            <DialogContent className="px-4 py-2 md:px-8 md:py-3">
                <div className="flex justify-between flex-col">
                    <TextInput label="List Name" value={name}
                               onChange={setName}
                               placeholder={"Insert name"}
                               id="list_name" required/>
                    <div className="flex gap-4 mt-16 justify-end">
                        <button
                            type="button"
                            className="flex items-center justify-center text-bluedeep hover:bg-gray-100 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl md:px-16 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                            onClick={() => onClose(null)}
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 md:px-16 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                            onClick={() => onCreate()}
                        >
                            Create
                        </button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>)
}
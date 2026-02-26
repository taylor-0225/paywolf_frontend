import React, {FormEvent, useEffect, useState} from "react";
import {
    Checkbox,
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    IconButton
} from "@mui/material";
import {Close} from "@mui/icons-material";
import TextInput from "@/components/TextInput";
import TextArea from "@/components/TextInput/TextArea";
import {toast} from "@/components/Toast";
import {Apis} from "@/api";
import {PlanEnum, UltimatePackageType} from "@/types";

interface Props {
    planPackage: UltimatePackageType;
    onClose: (refresh: boolean) => void;
}

export default function EditUltimatePackageDlg({planPackage, onClose}: Props) {
    const [dailyCampaign, setDailyCampaign] = useState(0);
    const [unlimitedCampaign, setUnlimitedCampaign] = useState(false);
    const [dailySearch, setDailySearch] = useState(0);
    const [unlimitedSearch, setUnlimitedSearch] = useState(false);
    const [price, setPrice] = useState(0);
    const [description, setDescription] = useState("");
    const [wireLink, setWireLink] = useState("");
    const [cryptoLink, setCryptoLink] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (planPackage) {
            setDailySearch(planPackage.dailySearch == -1 ? 0 : planPackage.dailySearch);
            setUnlimitedSearch(planPackage.dailySearch == -1);
            setDailyCampaign(planPackage.dailyCampaign == -1 ? 0 : planPackage.dailyCampaign);
            setUnlimitedCampaign(planPackage.dailyCampaign == -1);
            setPrice(planPackage.price);
            setDescription(planPackage.description);
            setWireLink(planPackage.wireLink);
            setCryptoLink(planPackage.cryptoLink);
        }
    }, [planPackage])

    const onAdd = async (event: FormEvent) => {
        event.preventDefault();

        if (dailySearch < -1 || (dailySearch == 0 && !unlimitedSearch)) {
            return toast.notify("Please fill valid search", {type: "error"});
        }

        if (dailyCampaign < -1 || (dailyCampaign == 0 && !unlimitedCampaign)) {
            return toast.notify("Please fill valid credits", {type: "error"});
        }

        if (price < 0) {
            return toast.notify("Please fill valid price", {type: "error"});
        }

        setSaving(true);
        const payload = {
            dailyCredits: unlimitedCampaign ? -1 : dailyCampaign,
            dailySearch: unlimitedSearch ? -1 : dailySearch,
            price,
            description,
            wireLink: wireLink,
            cryptoLink: cryptoLink,
        }
        const res = await Apis.setPlan(PlanEnum.Ultimate, payload);
        if (res.success) {
            onClose(true);
        } else {
            toast.notify(res.error_message, {type: "error"});
        }
        setSaving(false);
    }

    return (
        <Dialog onClose={() => onClose(false)} open={true} maxWidth="lg" fullWidth>
            <DialogTitle className="font-quicksand p-8 text-4xl font-bold">
                Edit Package
                <IconButton
                    aria-label="close"
                    onClick={() => onClose(false)}
                    sx={{
                        position: 'absolute',
                        right: 24,
                        top: 24,
                    }}
                >
                    <Close/>
                </IconButton>
            </DialogTitle>
            <DialogContent className="px-8 py-6">
                <form onSubmit={onAdd}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div className="col-span-1">
                            <div className="">
                                <TextInput label="Package Title" value="Ultimate"
                                           onChange={() => {}}
                                           disabled
                                           placeholder={"Package Name"}
                                           id="package-name" required/>
                            </div>
                            <div className="mt-4 grid grid-cols-2 gap-2">
                                <div className="col-span-1">
                                    <TextInput label="Credits Price" value={price.toString()}
                                               onChange={(value) => {
                                                   let val = Number(value);
                                                   if (isNaN(val)) {
                                                       val = 0;
                                                   }
                                                   setPrice(val);
                                               }}
                                               placeholder={"Price"}
                                               type="number"
                                               id="price"
                                               required
                                    />
                                </div>
                                <div className="col-span-1">
                                    <TextInput label="Currency" value="Є Euro"
                                               onChange={() => {}}
                                               placeholder={"Currency"}
                                               type="text"
                                               id="currency"
                                               required
                                               disabled
                                    />
                                </div>
                            </div>
                            <div className="mt-4 flex gap-4 items-end">
                                <TextInput label="Daily Search" value={dailySearch.toString()}
                                           onChange={(value) => {
                                               let val = Number(value);
                                               if (isNaN(val)) {
                                                   val = 0;
                                               }
                                               setDailySearch(val)
                                           }}
                                           type="number"
                                           placeholder={"Search"}
                                           id="search"
                                           required
                                           disabled={unlimitedSearch}
                                />
                                <FormControlLabel
                                    label="Unlimited"
                                    control={
                                        <Checkbox
                                            checked={unlimitedSearch}
                                            onChange={(event) => setUnlimitedSearch(event.target.checked)}
                                        />
                                    }
                                />
                            </div>
                            <div className="mt-4 flex gap-4 items-end">
                                <TextInput label="Daily Campagin" value={dailyCampaign.toString()}
                                           onChange={(value) => {
                                               let val = Number(value);
                                               if (isNaN(val)) {
                                                   val = 0;
                                               }
                                               setDailyCampaign(val)
                                           }}
                                           type="number"
                                           placeholder={"Credits"}
                                           id="credits"
                                           required
                                           disabled={unlimitedCampaign}
                                />
                                <FormControlLabel
                                    label="Unlimited"
                                    control={
                                        <Checkbox
                                            checked={unlimitedCampaign}
                                            onChange={(event) => setUnlimitedCampaign(event.target.checked)}
                                        />
                                    }
                                />
                            </div>
                            <div className="mt-4 flex gap-4 items-end">
                                <TextInput label="Wire Transfer Payment Link" value={wireLink.toString()}
                                           onChange={(value) => {
                                               setWireLink(value)
                                           }}
                                           type="text"
                                           placeholder={"Insert Link"}
                                           id="wire-transfer-link"
                                           required
                                />
                            </div>
                            <div className="mt-4 flex gap-4 items-end">
                                <TextInput label="Crypto Payment Link" value={cryptoLink.toString()}
                                           onChange={(value) => {
                                               setCryptoLink(value)
                                           }}
                                           required={false}
                                           type="text"
                                           placeholder={"Insert Link"}
                                           id="crypto-payment-link"
                                />
                            </div>
                        </div>
                        <div className="col-span-1">
                            <div className="">
                                <TextArea label="Description" value={description}
                                          onChange={setDescription}
                                          placeholder={"Description"}
                                          style={{resize: "none", height: "275px"}}
                                          id="description" required/>
                            </div>
                            <div className="flex gap-4 mt-8 justify-center sm:justify-end flex-wrap-reverse">
                                <button
                                    type="button"
                                    className="flex items-center justify-center text-black-100 hover:bg-gray-100 border-2 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl px-16 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                                    onClick={() => onClose(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 px-16 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                                >
                                    {saving ? (
                                        <CircularProgress
                                            size={24}
                                            disableShrink
                                            sx={{color: "white"}}
                                        />
                                    ) : (
                                        "Save"
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </DialogContent>
        </Dialog>)
}
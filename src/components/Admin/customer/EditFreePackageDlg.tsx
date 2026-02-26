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
import {FreePackageType, PlanEnum} from "@/types";

interface Props {
    planPackage: FreePackageType;
    onClose: (refresh: boolean) => void;
}

export default function EditFreePackageDlg({planPackage, onClose}: Props) {
    const [dailyCredits, setDailyCredits] = useState(0);
    const [unlimitedCredits, setUnlimitedCredits] = useState(false);
    const [dailySearch, setDailySearch] = useState(0);
    const [unlimitedSearch, setUnlimitedSearch] = useState(false);
    const [dailyCampaign, setDailyCampaign] = useState(0);
    const [unlimitedCampaign, setUnlimitedCampaign] = useState(false);
    const [description, setDescription] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (planPackage) {
            setDailySearch(planPackage.dailySearch == -1 ? 0 : planPackage.dailySearch);
            setUnlimitedSearch(planPackage.dailySearch == -1);
            setDailyCredits(planPackage.dailyCredits == -1 ? 0 : planPackage.dailyCredits);
            setUnlimitedCredits(planPackage.dailyCredits == -1);
            setDailyCampaign(planPackage.dailyCampaign == -1 ? 0 : planPackage.dailyCampaign);
            setUnlimitedCampaign(planPackage.dailyCampaign == -1);
            setDescription(planPackage.description);
        }
    }, [planPackage])

    const onAdd = async (event: FormEvent) => {
        event.preventDefault();

        if (dailyCredits < -1 || (dailyCredits == 0 && !unlimitedCredits)) {
            return toast.notify("Please fill valid credits", {type: "error"});
        }
        if (dailySearch < -1 || (dailySearch == 0 && !unlimitedSearch)) {
            return toast.notify("Please fill valid search", {type: "error"});
        }
        if (dailyCampaign < -1 || (dailyCampaign == 0 && !unlimitedCampaign)) {
            return toast.notify("Please fill valid credits", {type: "error"});
        }

        setSaving(true);
        const payload = {
            dailyCredits: unlimitedCredits ? -1 : dailyCredits,
            dailySearch: unlimitedSearch ? -1 : dailySearch,
            dailyCampaign: unlimitedCampaign ? -1 : dailyCampaign,
            description,
        }
        const res = await Apis.setPlan(PlanEnum.Free, payload);
        if (res.success) {
            onClose(true);
        } else {
            toast.notify(res.error_message, {type: "error"});
        }
        setSaving(false);
    }

    return (
        <Dialog onClose={() => onClose(false)} open={true} maxWidth="lg" fullWidth>
            <DialogTitle className="font-quicksand sm:p-8 p-4 text-4xl font-bold">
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
                                <TextInput label="Package Title" value="Free Plan"
                                           disabled
                                           onChange={() => {}}
                                           placeholder={"Package Name"}
                                           id="package-name" required/>
                            </div>
                            <div className="mt-4 flex gap-4 items-end">
                                <TextInput label="Daily Credits" value={dailyCredits.toString()}
                                           onChange={(value) => {
                                               let val = Number(value);
                                               if (isNaN(val)) {
                                                   val = 0;
                                               }
                                               setDailyCredits(val)
                                           }}
                                           type="number"
                                           placeholder={"Credits"}
                                           id="credits"
                                           required
                                           disabled={unlimitedCredits}
                                />
                                <FormControlLabel
                                    label="Unlimited"
                                    control={
                                        <Checkbox
                                            checked={unlimitedCredits}
                                            onChange={(event) => setUnlimitedCredits(event.target.checked)}
                                        />
                                    }
                                />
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
                                <TextInput label="Daily Campaign*" value={dailyCampaign.toString()}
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
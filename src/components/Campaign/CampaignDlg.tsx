import React, {useEffect, useState} from "react";
import {CircularProgress, Dialog, DialogContent, DialogTitle, IconButton} from "@mui/material";
import {Close, Info, Sync, ViewList} from "@mui/icons-material";
import TextInput from "@/components/TextInput";
import {CampaignStrategy, CampaignType, LeadList} from "@/types";
import {toast} from "@/components/Toast";
import {Apis} from "@/api";
import ListSelect from "@/components/Campaign/ListSelect";
import TextArea from "@/components/TextInput/TextArea";
import StrategySelect from "@/components/Campaign/StrategySelect";

interface Props {
    campaign: CampaignType | undefined;
    onClose: (refresh: boolean) => void;
}

export default function CampaignDlg({campaign, onClose}: Props) {
    const [name, setName] = useState(campaign?.name ?? "");
    const [leadListId, setLeadListId] = useState<number | undefined>(campaign?.leadListId ?? undefined);
    const [lists, setLists] = useState<Array<LeadList>>([]);
    const [subject, setSubject] = useState(campaign?.subject ?? "");
    const [message, setMessage] = useState(campaign?.message ?? "");
    const [strategy, setStrategy] = useState(campaign?.strategy ?? CampaignStrategy.Email);
    const [saving, setSaving] = useState(false);
    const [generating, setGenerating] = useState(false);
    const [step, setStep] = useState(0);
    const [templates, setTemplateList] = useState<Array<{ subject: string, message: string }>>([]);

    useEffect(() => {
        Apis.getLeadList(1, 100).then((res) => {
            if (res.success) {
                setLists(res.data.items);
            } else {
                toast.notify(res.error_message, {type: 'error'})
            }
        }).catch((error: any) => {})
    }, []);

    const onNext = async () => {
        switch (step) {
            case 0:
                if (!name) {
                    toast.notify("Please input campaign name");
                    return;
                }
                if (!leadListId) {
                    toast.notify("Please select target list");
                    return;
                }

                setStep(step + 1);
                break;
            case 1: {
                setSaving(true);

                let payload: any = {
                    name,
                    leadListId,
                    subject,
                    message,
                    strategy,
                };
                if(campaign) {
                    payload = {...payload, id: campaign.id};
                }

                const res = await Apis.saveCampaign(payload);
                if (res.success) {
                    toast.notify("Campaign saved");
                    onClose(true);
                } else {
                    toast.notify(res.error_message, {type: "error"});
                }

                setSaving(false);
            }
        }
    }

    const onGenerateMessageByAI = async (message: string) => {
        setGenerating(true);
        const res = await Apis.generateMessageByChatGpt(strategy, message);
        if (res.success) {
            if (message.length == 0) {
                setTemplateList(res.data);
            } else {
                setSubject(res.data[0].subject)
                setMessage(res.data[0].message);
            }
        } else {
            toast.notify(res.error_message, {type: "error"});
        }
        setGenerating(false);
    }

    return (
        <Dialog onClose={() => onClose(false)} open={true} maxWidth="md" fullWidth>
            <DialogContent className="px-2 py-2 md:px-8 md:py-3">
                <div className="flex justify-between items-center">
                    <DialogTitle className="font-quicksand sm:text-3xl text-2xl md:text-4xl font-bold">
                        Start Campaign
                    </DialogTitle>
                    <IconButton
                        aria-label="close"
                        onClick={() => onClose(false)}
                        sx={{ padding: '12px' }}
                    >
                        <Close/>
                    </IconButton>
                </div>
                <div className="sm:flex justify-around gap-8 my-8">
                    <div className="flex flex-col">
                        <div className="flex-grow">
                            {
                                step == 0 ? <>
                                    <TextInput label="Campaign Name" value={name}
                                               onChange={setName}
                                               placeholder={"Insert name"}
                                               id="campaign_name" required/>
                                    <div className="mt-8">
                                        <ListSelect list={leadListId} lists={lists} onSelect={(listId) => setLeadListId(listId)} />
                                    </div>
                                </> : <>
                                    <StrategySelect strategy={strategy} onSelect={(st) => setStrategy(st)} />
                                    {
                                        (strategy == CampaignStrategy.Email || strategy == CampaignStrategy.LinkedinMessage) &&
                                        <>
                                            <div className="mt-8">
                                                <TextInput label="Subject" value={subject}
                                                           onChange={setSubject}
                                                           placeholder={"Insert subject"}
                                                           id="subject" required/>
                                            </div>
                                            <div className="mt-8">
                                                <TextArea label="Message" value={message}
                                                          onChange={setMessage}
                                                          placeholder={"Type message"}
                                                          style={{resize: "none", height: "275px"}}
                                                          id="message" required/>
                                            </div>
                                            <div className="mt-2 text-sm">
                                                <Info className="w-[20px] mr-1" />
                                                <span>[Name] will be replaced with target lead's name. </span><br/>
                                                <span className="pl-6">[Your Name] will be replaced with your name.</span>
                                            </div>
                                            <div className="flex gap-4 mt-4 justify-around">
                                                {
                                                    generating ?
                                                        <CircularProgress
                                                            size={24}
                                                            disableShrink
                                                            sx={{color: "black"}}
                                                        />
                                                        :
                                                        <>
                                                            <button
                                                                type="button"
                                                                className="flex items-center gap-1 justify-center text-black-100 hover:bg-gray-100 font-bold text-md rounded-xl px-4 py-3 text-center"
                                                                onClick={() => onGenerateMessageByAI("")}
                                                                disabled={step == 0}
                                                            >
                                                                <ViewList />
                                                                Templates by AI
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className={"flex items-center gap-1 justify-center text-black-100 hover:bg-gray-100 font-bold text-md rounded-xl px-4 py-3 text-center" + (message.length < 50 ? " text-bluedeep" : "")}
                                                                onClick={() => onGenerateMessageByAI(message)}
                                                                disabled={message.length < 50}
                                                            >
                                                                <Sync />
                                                                Complete by AI
                                                            </button>
                                                        </>
                                                }
                                            </div>
                                        </>
                                    }
                                </>
                            }
                        </div>
                        <div className="gap-4 mt-16 sm:flex hidden">
                            <button
                                type="button"
                                className="flex items-center justify-center text-bluedeep hover:bg-gray-100 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl md:px-16 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                                onClick={() => setStep(0)}
                                disabled={step == 0}
                            >
                                Previous
                            </button>
                            <button
                                type="button"
                                className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 md:px-16 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                                onClick={() => onNext()}
                            >
                                {saving ? (
                                    <CircularProgress
                                        size={24}
                                        disableShrink
                                        sx={{color: "white"}}
                                    />
                                ) : (
                                    step == 0 ? "Next" : "Save"
                                )}
                            </button>
                        </div>
                    </div>
                    {
                        templates.length > 0 ?
                            <div className="overflow-y-auto h-[640px]">
                                { templates.map((t, i) => (
                                    <div key={i} className="px-4 py-2 rounded-2xl mb-4 mx-2 bg-gray-600 cursor-pointer text-white" onClick={() => {
                                        setSubject(t.subject)
                                        setMessage(t.message)
                                    }}>
                                        <div dangerouslySetInnerHTML={{ __html: t.subject }}></div>
                                        <div dangerouslySetInnerHTML={{ __html: t.message }}></div>
                                    </div>)) }
                            </div>
                            :
                        <div className="hidden xl:block">
                            <img
                                alt="outside_logo"
                                className="w-full h-[670px] object-cover rounded-2xl"
                                src="/static/images/backgrounds/dialog_back1.png"
                            />
                        </div>
                    }
                </div>
                <div className="gap-4 mb-8 sm:hidden flex">
                    <button
                        type="button"
                        className="flex items-center justify-center text-bluedeep hover:bg-gray-100 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl md:px-16 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                        onClick={() => setStep(0)}
                        disabled={step == 0}
                    >
                        Previous
                    </button>
                    <button
                        type="button"
                        className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 md:px-16 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                        onClick={() => onNext()}
                    >
                        {saving ? (
                            <CircularProgress
                                size={24}
                                disableShrink
                                sx={{color: "white"}}
                            />
                        ) : (
                            step == 0 ? "Next" : "Save"
                        )}
                    </button>
                </div>
            </DialogContent>
        </Dialog>)
}
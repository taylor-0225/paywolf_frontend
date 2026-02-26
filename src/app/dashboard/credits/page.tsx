"use client";
import React, {useEffect, useState} from "react";
import {FreePackageType, PlanEnum, PlanType, UltimatePackageType} from "@/types";
import {PaddleLoader} from "@/components/Paddle/PaddleLoader";
import {useAuthContext} from "@/auth/context";
import {Apis} from "@/api";
import {toast} from "@/components/Toast";
import {Box, Button, CircularProgress, Slider} from "@mui/material";

const WIRETRANSFER_PAYMENT = 0;
const CARD_PAYMENT = 1;
const CRYPTO_PAYMENT = 2;

export default function Credits() {
    const {user, reAuth} = useAuthContext();
    const [freePackage, setFreePackage] = useState<FreePackageType>({
        dailyCampaign: 1,
        dailyCredits: 5,
        dailySearch: 1,
        description: "",
    });
    const [ultimatePackage, setUltimatePackage] = useState<UltimatePackageType>({
        dailyCampaign: 1,
        dailySearch: 1,
        price: 0.6,
        description: "",
        wireLink: "",
        cryptoLink: "",
    })
    const [loading, setLoading] = useState(false);
    const [credits, setCredits] = useState(50);
    const [paymentType, setPaymentType] = useState(CARD_PAYMENT);

    const euroAmount = credits * ultimatePackage.price;

    useEffect(() => {
        setLoading(true);
        Apis.getPlans().then((res) => {
            if (res.success) {
                const plans = res.data;
                for(const plan of plans) {
                    if (plan.planType == PlanEnum.Free) {
                        setFreePackage(plan);
                    } else if (plan.planType == PlanEnum.Ultimate) {
                        setUltimatePackage(plan);
                    }
                }
            } else {
                toast.notify(res.error_message, {type: "error"});
            }
            setLoading(false);
        })
    }, []);

    const onPurchaseWithPaddle = async () => {
        if (loading || !user) return;

        let customer: any = { email: user.email };

        const res = await Apis.getPaddlePriceId(euroAmount);
        if (!res.success || !res.data.success) {
            return toast.notify("Payment failed. Please contact with team!", {type: 'error'})
        }
        const priceId = res.data.priceId;

        // purchase
        if (Paddle) {
            Paddle.Checkout.open({
                settings: {
                    theme: 'light'
                },
                items: [
                    {
                        priceId: priceId,
                        quantity: 1
                    }
                ],
                customer: customer
            })
        }
    }

    const onPurchase = async () => {
       switch (paymentType) {
           case WIRETRANSFER_PAYMENT:
               window.open(ultimatePackage.wireLink, "_blank");
               break;
           case CARD_PAYMENT:
               return onPurchaseWithPaddle();
           case CRYPTO_PAYMENT:
               break;
       }
    }

    return (<div className="">
        <PaddleLoader/>
        <div className="mt-6 rounded-3xl bg-white relative">
            <div className="mt-6 rounded-3xl md:px-4 px-2 py-6 flex justify-between bg-white gap-2 flex-wrap xl:flex-nowrap">
                <div className="rounded-2xl bg-[#F7F9FB] p-10 w-full sm:w-1/3">
                    <div className="title1">Free</div>
                    <div className="mt-7">
                        <span style={{whiteSpace: "pre-line", lineHeight: "32px", fontSize: "14px"}} className="text-xl font-inter text-black-100">
                            ✔ {freePackage.dailyCredits == -1 ? "Unlimited" : freePackage.dailyCredits} Credits/Daily<br/>
                            ✔ {freePackage.dailySearch == -1 ? "Unlimited" : freePackage.dailySearch} Search/Daily<br/>
                            ✔ {freePackage.dailyCampaign == -1 ? "Unlimited" : freePackage.dailyCampaign} Campaign/Daily<br/>
                            {freePackage.description}
                        </span>
                    </div>
                    <button className="bg-black-100 text-white mt-7 p-4 w-full hover:bg-dark-70 rounded-full"
                            onClick={onPurchase}>Select Plan</button>
                </div>
                <div className="rounded-2xl bg-[#F7F9FB] p-10 w-full sm:w-2/3">
                    <div className="title1">Ultimate</div>
                    <div className="mt-7">
                        <span style={{whiteSpace: "pre-line", lineHeight: "32px", fontSize: "14px"}} className="text-xl font-inter text-black-100">
                            ✔ Bulk Search<br/>
                            ✔ {ultimatePackage.dailySearch == -1 ? "Unlimited" : ultimatePackage.dailySearch} Search/Daily<br/>
                            ✔ {ultimatePackage.dailyCampaign == -1 ? "Unlimited" : ultimatePackage.dailyCampaign} Campaign/Daily<br/>
                            {ultimatePackage.description}
                        </span>
                    </div>
                    <div className="mt-4">
                        <label className="title3">Credits Amount</label>
                        <Box className="mt-12">
                            <Slider
                                value={credits}
                                aria-label="Default"
                                valueLabelDisplay="on"
                                getAriaValueText={(v) => `${v}`}
                                onChange={(event, v) => setCredits(v as number)}
                                step={50}
                                min={50}
                                max={250000}
                                color="primary"
                            />
                        </Box>
                        <div className="flex justify-between items-center">
                            <label>Total</label>
                            <div className="flex items-center">
                                <button className="bg-black-100 text-white font-bold p-2" onClick={() => credits > 50 ? setCredits(credits - 50) : null}>-</button>
                                <label className="px-4">{euroAmount} €</label>
                                <button className="bg-black-100 text-white font-bold p-2" onClick={() => credits < 250000 ? setCredits(credits + 50) : null}>+</button>
                            </div>
                        </div>
                    </div>
                    <div className="mt-4">
                        <label className="title3">Select payment method</label>
                        <div className="flex items-center justify-around flex-wrap">
                            <button className="bg-black-100 text-white font-bold mt-7 py-4 px-8" disabled={!ultimatePackage.wireLink} onClick={() => setPaymentType(WIRETRANSFER_PAYMENT)}>
                                {
                                    paymentType == WIRETRANSFER_PAYMENT ? "✔ Wire Transfer" : "Wire Transfer"
                                }
                            </button>
                            <button className="bg-black-100 text-white font-bold mt-7 py-4 px-8" onClick={() => setPaymentType(CARD_PAYMENT)}>
                                {
                                    paymentType == CARD_PAYMENT ? "✔ Card" : "Card"
                                }
                            </button>
                            <button className="bg-gray-300 text-white font-bold mt-7 py-4 px-8" disabled onClick={() => setPaymentType(CRYPTO_PAYMENT)}>Crypto (Coming Soon)</button>
                        </div>
                    </div>
                    <button className="bg-black-100 text-white mt-7 p-4 w-full hover:bg-dark-70 rounded-full"
                            onClick={onPurchase}>Buy Credits</button>
                </div>
            </div>
        </div>
    </div>);
}
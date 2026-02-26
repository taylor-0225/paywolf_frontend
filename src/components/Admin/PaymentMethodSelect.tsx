import React from "react";
import { MenuItem, Select } from "@mui/material";
import { styled } from "@mui/styles";
import {PaymentMethod} from "@/types";
import {AccountBalance, CreditCardSharp, CurrencyBitcoin} from "@mui/icons-material";

interface Props {
    method: PaymentMethod;
    onSelect: (method: PaymentMethod) => void;
    className?: String;
    textStyle?: any;
}

const CustomSelect = styled(Select)(({theme}) => ({
    '&': {
        background: "#FAFAFA",
        borderRadius: "8px",
    },
    '& fieldset': {
        border: "0px",
    },
}))

export default function PaymentMethodSelect({method, onSelect, className = "", textStyle = {}}: Props) {
    const paymentMethods = [
        { text: "Wire", value: PaymentMethod.WireTransfer, icon: <AccountBalance /> },
        { text: "Card", value: PaymentMethod.Card, icon: <CreditCardSharp /> },
        { text: "Crypto", value: PaymentMethod.Crypto, icon: <CurrencyBitcoin /> }
    ];

    return (
        <div className={"w-full rounded-xl bg-white"}>
            <label style={{fontWeight: 700, fontSize: 16, lineHeight: "26px", color: "black", fontFamily: "Inter", ...textStyle}} htmlFor="payment-method-select">
                Payment Method
            </label>
            <CustomSelect
                id="payment-method-select"
                className="w-full mt-1"
                onChange={(event) => onSelect(event.target.value as PaymentMethod)}
                size="small"
                value={method}
                required
            >
                {
                    paymentMethods.map(method => <MenuItem key={method.value} value={method.value}>
                        <div className="flex items-center py-1 px-2 gap-2">
                            {method.icon}
                            {method.text}
                        </div>
                    </MenuItem>)
                }
            </CustomSelect>
        </div>

    );
}
import React, { useEffect, useState } from "react";
import { TransactionType } from "@/types";
import { Apis } from "@/api";
import { toast } from "@/components/Toast";

interface DeviceProps {
    icon: number;
    name: string;
    plan: string;
    sales: number;
}

const backgrounds = [
    'linear-gradient(139deg, #FF6388 0%, #FF89A5 91.67%)',
    'linear-gradient(139deg, #819BF8 0%, rgba(200, 158, 253, 0.79) 91.67%)',
    'linear-gradient(139deg, #00BBF6 0%, #B6FFF2 100%)',
]

const images = [
    '/static/images/plans/square_bus.png',
    '/static/images/plans/square_free.png',
    '/static/images/plans/square_hobby.png',
]

function History({icon, name, plan, sales}: DeviceProps) {
    return (
        <div className="flex items-center justify-between rounded-xl bg-[#AEAEAE1C] mb-4 p-4 min-w-[240px]">
            <span className="p-2 bg-white rounded-md" style={{ background: backgrounds[icon % 3] }}>
                   <img
                       alt="history"
                       className="w-[32px] h-[32px]"
                       src={images[icon % 3]}
                   />
            </span>
            <div className="flex-grow mx-2 min-w-[80px]">
                <div className="font-bold text-lg text-ellipsis overflow-hidden whitespace-nowrap">{name}</div>
                <div className="text-md text-greyblack">{plan}</div>
            </div>
            <div className="p-2 text-white text-md font-bold bg-success rounded-lg">+${sales}</div>
        </div>
    )
}

export default function SalesHistory() {
    const [list, setList] = useState<Array<TransactionType>>([]);

    useEffect(() => {
        Apis.getSalesHistory("month", 1, 6).then(res => {
            if (res.success) {
                setList(res.data.items);
            } else {
                toast.notify(res.error_message, { type: "error" });
            }
        })
    }, []);

    return (<div className="rounded-3xl bg-white py-6 px-4">
        <div className="mb-8">
            <label className="title3">Sales History</label>
        </div>
        <div>
            {
                list.map((row) => <History key={row.id} icon={1} name={row.user.firstName ?? "-"} plan={row.productName} sales={row.amount}/>)
            }
        </div>
    </div>);
}
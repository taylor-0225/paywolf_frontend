import {BillingAddressType} from "@/types";

type Props = {
    isIndividual: boolean
    data: BillingAddressType
    onEdit: () => void
}

export default function BillingAddress({isIndividual, data, onEdit}: Props) {
    if (isIndividual) {
        return (
            <div className="rounded-2xl bg-primary-purple-50 p-4 min-w-[270px]">
                <div className="flex justify-between items-center">
                    <div className="text-md font-bold font-inter">
                        {data.firstName} {data.lastName} {data.isActive && <span
                        className="rounded-full py-1 px-2 ml-2 bg-[#DEF8EE] text-[#4AA785] font-medium text-sm">active</span>}
                    </div>
                    <button className="bg-black-5 px-3 py-1 rounded-xl font-inter text-md" onClick={onEdit}>Edit
                    </button>
                </div>
                <div className="mt-2 text-sm font-inter" style={{lineHeight: "18px"}}>
                    <div>{data.address}</div>
                    {data.phone && <div>{data.phone}</div>}
                    <div>{data.country}</div>
                </div>
            </div>
        )
    }

    return (
        <div className="rounded-2xl bg-primary-purple-50 p-4 min-w-[270px]">
            <div className="flex justify-between items-center">
                <div className="text-md font-bold font-inter">
                    {data.companyName} {data.isActive && <span
                    className="rounded-full py-1 px-2 ml-2 bg-[#DEF8EE] text-[#4AA785] font-medium text-sm">active</span>}
                </div>
                <button className="bg-black-5 px-3 py-1 rounded-xl font-inter text-md" onClick={onEdit}>Edit</button>
            </div>
            <div className="mt-2 text-sm font-inter" style={{lineHeight: "18px"}}>
                <div>{data.companyAddress}</div>
                <div>{data.country}</div>
            </div>
        </div>
    )
}
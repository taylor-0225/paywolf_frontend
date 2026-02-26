import React from "react";
import { Laptop, Monitor, Phone, Smartphone, TabletAndroid } from "@mui/icons-material";

interface DeviceProps {
    icon: React.ReactNode;
    label: string;
    users: number;
}

function Device({icon, label, users}: DeviceProps) {
    return (
        <div className="flex items-center justify-between rounded-xl bg-[#AEAEAE1C] mb-4 p-4">
            <div className="">
                <span className="p-2 bg-white rounded-md">{icon}</span>
                <span className="ml-1 title3">{label}</span>
            </div>
            <div className="title3">{users} <span className="text-[#A1A1A1]">users</span></div>
        </div>
    )
}

export default function UserDevices({ data }: { data: Array<{ device: string, users: number }> }) {
    console.log(data);
    return (<div className="rounded-3xl bg-white py-6 px-4">
        <div className="mb-8">
            <label className="title3">User Device</label>
        </div>
        <div>
            {
                data.map(item => {
                    switch (item.device) {
                        case "mobile":
                            return <Device key={item.device} icon={<Smartphone/>} label={"Mobile"} users={item.users}/>;
                        case "tablet":
                            return <Device key={item.device} icon={<TabletAndroid/>} label={"Tablet"} users={item.users}/>
                        case "laptop":
                            return <Device key={item.device} icon={<Laptop/>} label={"Laptop"} users={item.users}/>
                        case "desktop":
                            return <Device key={item.device} icon={<Monitor/>} label={"Computer"} users={item.users}/>
                    }
                    return null;
                })
            }
        </div>
    </div>);
}
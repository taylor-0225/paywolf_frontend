import React from "react";

interface Props {
    activeSubscriptions: number;
    totalUsers: number;
}

function AdminBackground2({activeSubscriptions, totalUsers}: Props) {
    return (
        <div className="relative rounded-3xl text-center">
            <img
                alt="outside_logo"
                className="w-full h-[550px] object-cover rounded-3xl"
                src="/static/images/backgrounds/admin_analytics_back2.png"
            />
            <div className="absolute w-full top-0 text-white py-12">
                <div className="title2 mb-2">Active Subscription</div>
                <div className="font-bold text-6xl font-inter">{activeSubscriptions.toLocaleString("en-US")}</div>
                <div className="title2 mb-2 mt-32">Total User</div>
                <div className="font-bold text-6xl font-inter">{totalUsers.toLocaleString("en-US")}</div>
            </div>
        </div>
    )
}

export default AdminBackground2;
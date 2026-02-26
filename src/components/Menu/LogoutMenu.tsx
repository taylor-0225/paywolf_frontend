import React from 'react';
import { useRouter } from "next/navigation";
import { useAuthContext } from "@/auth/context";

export interface Props {
    NavIcon: React.FC<any>;
    text?: string;
}

export default function LogoutMenu({NavIcon, text}: Props) {
    const { resetUserInfo } = useAuthContext();
    const router = useRouter();

    const handleLogout = () => {
        router.replace("/");
        resetUserInfo();
    }

    return (
        <li className="my-2">
            <div onClick={handleLogout} className="flex items-center gap-2 px-6 py-2 title3 text-black-100 rounded-full cursor-pointer hover:bg-gray-200">
                <NavIcon width={24} height={24} />
                {text}
            </div>
        </li>
    );
}
import React from 'react';
import Link from 'next/link';
import { usePathname } from "next/navigation";

export interface Props {
    to: string;
    NavIcon: React.FC<any>;
    target?: string;
    text?: string;
    parent?: boolean;
    onClick: () => void;
}

export default function NavigationItem({to, NavIcon, text, parent, onClick, target = "_self"}: Props) {
    const pathname = usePathname();
    const active = parent ? pathname.includes(to) : pathname == to;
    return (
        <li className="my-2">
            <Link href={to} onClick={onClick} target={target} className={"flex items-center gap-2 px-6 py-2 rounded-full title3" + (active ? " bg-black-100 text-white dark:bg-white dark:text-black-100" : " text-bluedeep hover:bg-gray-200")}>
                <NavIcon width={24} height={24} />
                {text}
            </Link>
        </li>
    );
}

export interface INavigationProps {
    children: Array<React.ReactNode> | React.ReactNode;
}

export const Navigation = ({ children }: INavigationProps) => {
    return <ul className="">{children}</ul>;
};

"use client";
import React, { useState } from "react";
import moment from "moment";
import { AddCircleOutline, Menu, Search } from "@mui/icons-material";
import ScrapingDlg from "@/components/Result/ScrapingDlg";
import { IconButton } from "@mui/material";
import Link from "next/link";

interface Props {
    toggleDrawer: () => void;
}

export default function DashboardHeader({ toggleDrawer }: Props) {
    const [openDlg, setOpenDlg] = useState(false);

    return (
        <div className="flex gap-2 w-full flex-wrap-reverse xl:gap-6">
            <div className="bg-white rounded-2xl flex-grow p-4 flex">
                <input id="search-text" className="outline-0 flex-grow title4 px-4" defaultValue={""} placeholder="Start Scraping" onClick={() => {setOpenDlg(true)}} readOnly />
                <Search className="text-grey-100" />
            </div>
            <div className="flex gap-2 xl:gap-6 items-center w-full sm:w-[unset]">
                <div className="bg-white rounded-2xl px-2 md:px-12 py-4 text-lg font-bold sm:title3 flex-grow text-center">
                    {moment().format("lll")}
                </div>
                <Link className="bg-black-100 rounded-2xl text-white sm:px-4 px-2 flex items-center gap-2 py-4 font-bold cursor-pointer" href={"/dashboard/credits"}>
                    <div className="">
                       <AddCircleOutline />
                    </div>
                    Credits
                </Link>
                <div className="bg-white rounded-2xl xl:hidden">
                    <IconButton
                        aria-label="toggle"
                        onClick={() => toggleDrawer()}
                        sx={{
                            padding: "16px"
                        }}
                    >
                        <Menu />
                    </IconButton>
                </div>
            </div>
            {
                openDlg &&
                <ScrapingDlg onClose={() => setOpenDlg(false)} />
            }
        </div>
    )
}
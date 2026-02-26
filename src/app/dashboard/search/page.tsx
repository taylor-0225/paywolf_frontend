"use client";
import React, {useState} from "react";
import { useAuthContext } from "@/auth/context";
import CountrySelect from "@/components/Result/CountrySelect";
import RegionSelect from "@/components/Result/RegionSelect";
import TextInput from "@/components/TextInput";
import {
    ScrapeItemType,
    ScrapeLinkedInPersonItemType,
    ScrapePlatformEnum,
    ScrapePlatformType,
} from "@/types";
import {CircularProgress, TablePagination} from "@mui/material";
import SearchLists from "@/components/Search/Lists";
import {Apis} from "@/api";
import {toast} from "@/components/Toast";
import {TablePaginationActions} from "@/components/Pagination/TablePaginationActions";
import PlatformSelect from "@/components/Result/PlatformSelect";
import {LeadListSearchTable} from "@/components/Search/LeadListSearchTable";
import CreateLeadListDlg from "@/components/Search/CreateLeadListDlg";

export default function Search() {
    const {user} = useAuthContext();
    const [refresh, setRefresh] = useState(false);
    const [searching, setSearching] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [country, setCountry] = useState("US");
    const [region, setRegion] = useState("");
    // const [companyName, setCompanyName] = useState("");
    // const [companySize, setCompanySize] = useState("");
    const [platform, setPlatform] = useState<ScrapePlatformType>(ScrapePlatformEnum.All);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [items, setItems] = useState<Array<ScrapeItemType | ScrapeLinkedInPersonItemType>>([]);

    const [rowsPerPage, setRowsPerPage] = React.useState(10);
    const [selectAll, setSelectAll] = useState(false);
    const [selectedIds, setSelectedIds] = useState<Array<number>>([]);
    const [creating, setCreating] = useState(false);
    const [searchPayload, setSearchPayload] = useState<any | undefined>(undefined);
    const [openDlg, setOpenDlg] = useState(false);

    const onSearch = async () => {
        setSearching(true);

        const v = region.split("~");
        const regionText = v.length > 1 ? v[1] : "";
        const regionCode = v.length > 1 ? v[1] : "";

        const payload = {
            platform,
            keyword,
            // companyName,
            country,
            region: regionText,
            regionCode,
            page: currentPage,
            rowsPerPage,
        };
        const res = await Apis.searchLeads(payload);
        if (res.success) {
            setPlatform(res.data.platform);
            setItems(res.data.items);
            setSearchPayload(payload);
            setTotalResults(res.data.totalResults);
            setSelectAll(false);
            setSelectedIds([]);
        } else {
            toast.notify(res.error_message, {type: 'error'})
        }
        setSearching(false);
    }

    const onCreateList = async (name: string) => {
        if(!selectAll && selectedIds.length == 0) {
            return toast.notify("Please select leads on searched list", {type: 'error'})
        }

        if (!searchPayload) return;

        setCreating(true);
        const payload = {
            ...searchPayload,
            name,
            selectAll,
            selectedIds,
        };
        const res = await Apis.createLeadList(payload);
        if (res.success) {
            setRefresh(!refresh);
        } else {
            toast.notify(res.error_message, {type: 'error'})
        }
        setCreating(false);
    }

    const handleChangePage = (event: unknown, newPage: number) => {
        setCurrentPage(newPage + 1);
        onSearch();
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(+event.target.value);
        setCurrentPage(1);
        onSearch();
    };

    return (<div className="">
        <div className="rounded-3xl bg-white p-4 md:py-6 md:px-10">
            <label className="title2">Database Search</label>
            <div className="flex justify-between gap-8 mt-8 flex-wrap sm:flex-nowrap">
                <div className="w-full">
                    <div className="">
                        <PlatformSelect platform={platform} onSelectPlatform={(p) => {
                            setPlatform(p);
                            setCountry("US");
                            setRegion("");
                            setItems([]);
                            setCurrentPage(1);
                        }}/>
                    </div>
                    <div className="mt-4">
                        <CountrySelect
                            country={country}
                            platform={platform}
                            onSelect={(country) => {
                                setCountry(country);
                                setRegion("");
                            }}
                        />
                    </div>
                    <div className="mt-4">
                        <RegionSelect
                            platform={platform}
                            country={country}
                            region={region}
                            onSelect={(val) => setRegion(val)}
                            required={false}
                        />
                    </div>
                </div>
                <div className="w-full">
                    <div className="">
                        <TextInput label="Insert Keyword" value={keyword}
                                   onChange={setKeyword}
                                   placeholder={"Insert keyword"}
                                   id="keyword" required/>
                    </div>
                    {/*<div className="mt-4">*/}
                    {/*    <TextInput label="Company Name" value={companyName}*/}
                    {/*               onChange={setCompanyName}*/}
                    {/*               placeholder={"Insert Company Name"}*/}
                    {/*               id="company_name" required/>*/}
                    {/*</div>*/}
                    {/*<div className="mt-4">*/}
                    {/*    <TextInput label="Company Size" value={companySize}*/}
                    {/*               onChange={setCompanySize}*/}
                    {/*               placeholder={"Insert Company Size"}*/}
                    {/*               id="company_size" required/>*/}
                    {/*</div>*/}
                </div>
            </div>
            <div className="float-right my-8">
                <button
                    type="button"
                    className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 rounded-xl title3 md:px-12 px-6 py-1.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700"
                    onClick={() => {
                        setCurrentPage(1);
                        onSearch();
                    }}
                >
                    {searching ? (
                        <CircularProgress
                            size={24}
                            disableShrink
                            sx={{color: "white"}}
                        />
                    ) : (
                        "Search"
                    )}
                </button>
            </div>

            <div>
                <LeadListSearchTable
                    platform={platform}
                    items={items}
                    isFreeAccount={false}
                    isProAccount={true}
                    selectedIds={selectedIds}
                    onSelectItem={(id, selected) => {
                        if (selected && !selectedIds.includes(id)) {
                            setSelectedIds([...selectedIds, id]);
                        } else if (!selected && selectedIds.includes(id)) {
                            setSelectedIds(selectedIds.filter(sid => sid != id));
                        }
                    }}
                    selectAll={selectAll}
                    onSelectAll={(selected) => {
                        setSelectAll(selected);
                        if(!selected) {
                            setSelectedIds([]);
                        }
                    }} />
                <div className="mt-8 mb-4 text-center">
                    {
                        searching &&
                        <CircularProgress
                            size={32}
                            disableShrink
                            sx={{color: "black"}}
                        />
                    }
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <TablePagination
                            rowsPerPageOptions={[10, 25, 50]}
                            component="div"
                            count={totalResults}
                            rowsPerPage={rowsPerPage}
                            page={currentPage - 1}
                            onPageChange={handleChangePage}
                            onRowsPerPageChange={handleChangeRowsPerPage}
                            ActionsComponent={TablePaginationActions}
                        />
                        <button
                            type="button"
                            className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 rounded-xl title3 md:px-12 px-6 py-1.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700"
                            onClick={() => {
                                if(!selectAll && selectedIds.length == 0) {
                                    return toast.notify("Please select leads on searched list", {type: 'error'})
                                }
                                setOpenDlg(true);
                            }}
                        >
                            {creating ? (
                                <CircularProgress
                                    size={24}
                                    disableShrink
                                    sx={{color: "white"}}
                                />
                            ) : (
                                "Create Lead List"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <div className="mt-6">
            <SearchLists refresh={refresh}/>
        </div>
        {
            openDlg &&
            <CreateLeadListDlg onClose={(name: null | string) => {
                if (name) {
                    onCreateList(name);
                }
                setOpenDlg(false);
            }} />
        }
    </div>);
}
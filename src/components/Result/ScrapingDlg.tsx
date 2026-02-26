import React, {useState} from "react";
import {Box, CircularProgress, Dialog, DialogContent, DialogTitle, IconButton, Tab} from "@mui/material";
import {Close} from "@mui/icons-material";
import TextInput from "@/components/TextInput";
import PlatformSelect from "@/components/Result/PlatformSelect";
import {ScrapePlatformEnum, ScrapePlatformType, ScrapeTypeEnum, SearchTypeEnum} from "@/types";
import CountrySelect from "@/components/Result/CountrySelect";
import {toast} from "@/components/Toast";
import RegionSelect from "@/components/Result/RegionSelect";
import {Apis} from "@/api";
import {useRouter} from "next/navigation";
import SearchTypeSelect from "@/components/Result/SearchTypeSelect";
import CompanySizeSelect from "@/components/Result/CompanySizeSelect";
import IndustrySelect from "@/components/Result/IndustrySelect";
import {TabContext, TabList, TabPanel} from "@mui/lab";

interface Props {
    onClose: () => void;
}

const SCRAPE_LEADS_TAB = "1";
const SCRAPE_COMPANY_TAB = "2";

export default function ScrapingDlg({onClose}: Props) {
    const router = useRouter();
    const [tab, setTab] = React.useState(SCRAPE_LEADS_TAB);
    const [keyword, setKeyword] = useState("");
    const [searchType, setSearchType] = useState(SearchTypeEnum.Company);
    const [country, setCountry] = useState("US");
    const [region, setRegion] = useState("");
    const [platform, setPlatform] = useState<ScrapePlatformType>(ScrapePlatformEnum.All);
    const [scrapping, setScrapping] = useState(false);
    const [industry, setIndustry] = useState<string[]>([]);
    const [companySize, setCompanySize] = useState<string[]>([]);

    const onScrape = async () => {
        if (tab == SCRAPE_LEADS_TAB && !keyword) {
            toast.notify("Please input keyword");
            return;
        }
        if (!region || region.length < 1) {
            toast.notify("Please select region");
            return;
        }

        setScrapping(true);

        let payload;
        if (tab == SCRAPE_LEADS_TAB) {
            let regionText = region;
            let regionCode = region;
            switch (platform) {
                case ScrapePlatformEnum.LinkedIn:
                {
                    const v = region.split("~");
                    regionText = v[0];
                    regionCode = v[1];
                }
            }
            payload = { scrapeType: ScrapeTypeEnum.Leads, keyword, country, region: regionText, platform, regionCode, searchType, industry, companySize };
        } else {
            const v = region.split("~");
            const regionText = v[0];
            const regionCode = v[1];

            payload = { scrapeType: ScrapeTypeEnum.Company, keyword, country, region: regionText, platform: ScrapePlatformEnum.LinkedIn, regionCode, searchType, industry, companySize };
        }

        const res = await Apis.startScrapping(payload);
        if (res.success) {
            toast.notify("Scrapping task is in queue list. Please wait some minutes");
            onClose();
            router.push(`/dashboard/results/${res.data.id}`)
        } else {
            toast.notify(res.error_message, { type: "error" });
        }

        setScrapping(false);
    }

    return (
        <Dialog onClose={onClose} open={true} maxWidth="md" fullWidth>
            <div className="flex justify-between items-center">
                <DialogTitle className="font-quicksand text-3xl md:text-4xl font-bold px-4 md:px-8 py-4">
                    Start Scraping
                </DialogTitle>
                <IconButton
                    aria-label="close"
                    onClick={onClose}
                    sx={{ padding: '20px' }}
                >
                    <Close/>
                </IconButton>
            </div>
            <DialogContent className="px-4 py-2 md:px-8 md:py-3">
                <div className="flex justify-around gap-8">
                    <div>
                        <TabContext value={tab}>
                            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                                <TabList onChange={(e, value) => setTab(value)}>
                                    <Tab label="Person" value={SCRAPE_LEADS_TAB} className="w-1/2"/>
                                    <Tab label="Company" value={SCRAPE_COMPANY_TAB} className="w-1/2"/>
                                </TabList>
                            </Box>
                            <TabPanel value={SCRAPE_LEADS_TAB}>
                                <TextInput label="Insert Keyword" value={keyword}
                                           onChange={setKeyword}
                                           placeholder={"Insert keyword"}
                                           id="keyword" required/>
                                <div className="mt-8">
                                    <PlatformSelect platform={platform} onSelectPlatform={(p) => {
                                        setPlatform(p);
                                        setCountry("US");
                                        setRegion("");
                                    }}/>
                                </div>
                                {
                                    platform == ScrapePlatformEnum.LinkedIn &&
                                    <div className="mt-8">
                                        <SearchTypeSelect
                                            searchType={searchType}
                                            onSelect={(st) => {
                                                setSearchType(st);
                                            }}
                                        />
                                    </div>
                                }
                                <div className="mt-8">
                                    <CountrySelect
                                        country={country}
                                        platform={platform}
                                        onSelect={(country) => {
                                            setCountry(country);
                                            setRegion("");
                                        }}
                                    />
                                </div>
                                <div className="mt-8">
                                    <RegionSelect
                                        platform={platform}
                                        country={country}
                                        region={region}
                                        onSelect={(val) => setRegion(val)}
                                    />
                                </div>
                                {
                                    platform == ScrapePlatformEnum.LinkedIn && searchType == SearchTypeEnum.Company &&
                                    <>
                                        <div className="mt-8">
                                            <IndustrySelect
                                                industry={industry}
                                                onSelect={(st) => {
                                                    setIndustry(st);
                                                }}
                                                required={false}
                                            />
                                        </div>
                                        <div className="mt-8">
                                            <CompanySizeSelect
                                                companySize={companySize}
                                                onSelect={(st) => {
                                                    setCompanySize(st);
                                                }}
                                                required={false}
                                            />
                                        </div>
                                    </>
                                }
                            </TabPanel>
                            <TabPanel value={SCRAPE_COMPANY_TAB}>
                                <TextInput label="Insert Keyword" value={keyword}
                                           onChange={setKeyword}
                                           placeholder={"Insert keyword"}
                                           id="keyword" required={false}/>
                                <div className="mt-8">
                                    <PlatformSelect
                                        platform={ScrapePlatformEnum.LinkedIn}
                                        disabled
                                        onSelectPlatform={(p) => {
                                            setPlatform(p);
                                            setCountry("US");
                                            setRegion("");
                                        }}/>
                                </div>
                                <div className="mt-8">
                                    <CountrySelect
                                        country={country}
                                        platform={ScrapePlatformEnum.LinkedIn}
                                        onSelect={(country) => {
                                            setCountry(country);
                                            setRegion("");
                                        }}
                                    />
                                </div>
                                <div className="mt-8">
                                    <RegionSelect
                                        platform={ScrapePlatformEnum.LinkedIn}
                                        country={country}
                                        region={region}
                                        onSelect={(val) => setRegion(val)}
                                    />
                                </div>
                                <div className="mt-8">
                                    <IndustrySelect
                                        industry={industry}
                                        onSelect={(st) => {
                                            setIndustry(st);
                                        }}
                                        required={false}
                                    />
                                </div>
                                <div className="mt-8">
                                    <CompanySizeSelect
                                        companySize={companySize}
                                        onSelect={(st) => {
                                            setCompanySize(st);
                                        }}
                                        required={false}
                                    />
                                </div>
                            </TabPanel>
                        </TabContext>

                        <div className="flex gap-4 mt-16">
                            <button
                                type="button"
                                className="flex items-center justify-center text-bluedeep hover:bg-gray-100 focus:ring-2 focus:outline-none focus:ring-blue-300 title3 rounded-xl md:px-16 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                                onClick={onClose}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                className="flex items-center justify-center text-white bg-black-100 hover:bg-gray-800 focus:ring-2 focus:outline-none focus:ring-blue-300 rounded-xl title3 md:px-16 px-8 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                                onClick={() => onScrape()}
                            >
                                {scrapping ? (
                                    <CircularProgress
                                        size={24}
                                        disableShrink
                                        sx={{color: "white"}}
                                    />
                                ) : (
                                    "Start"
                                )}
                            </button>
                        </div>
                    </div>
                    <div className="hidden xl:block">
                        <img
                            alt="outside_logo"
                            className="w-full h-[670px] object-cover rounded-2xl"
                            src="/static/images/backgrounds/dialog_back1.png"
                        />
                    </div>
                </div>
            </DialogContent>
        </Dialog>)
}
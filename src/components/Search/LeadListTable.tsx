import {
    Checkbox,
    Paper,
    Table,
    TableBody,
    TableCell,
    tableCellClasses,
    TableContainer,
    TableHead,
    TableRow, Tooltip
} from "@mui/material";
import {LeadListLinkedinItem, LeadListWebScraperItem, ScrapePlatformEnum, ScrapePlatformType} from "@/types";
import React from "react";
import {styled} from "@mui/styles";
import WordpressIcon from "@/assets/svg/wordpress.svg";
import ShopifyIcon from "@/assets/svg/shopify.svg";
import {
    Analytics,
    Check,
    Facebook,
    Google,
    LinkedIn,
    PhoneAndroid,
    Reviews,
    SignalCellularAlt, Star
} from "@mui/icons-material";


const StyledTableCell = styled(TableCell)(({theme}) => ({
    [`&.${tableCellClasses.head}`]: {
        color: '#99B2C6',
        fontSize: 14,
        padding: 6,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 12,
        padding: 6,
    },
}));

const StyledTableRow = styled(TableRow)(({theme}) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: '#f3f3f3',
    },
    // hide last border
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

interface Props {
    platform: ScrapePlatformType;
    items: Array<LeadListLinkedinItem | LeadListWebScraperItem>;
    isFreeAccount: boolean;
    isProAccount: boolean;
    selectedIds: Array<number>;
    onSelectItem: (id: number, selected: boolean) => void;
    selectAll: boolean;
    onSelectAll: (selectedAll: boolean) => void;
}

export const LeadListTable = ({ platform, items, isFreeAccount, isProAccount, selectedIds, onSelectItem, selectAll, onSelectAll }: Props) => {
    if (platform == ScrapePlatformEnum.LinkedIn) {
        const leadItems = items as Array<LeadListLinkedinItem>;
        return (
            <TableContainer component={Paper} className="overflow-y-auto max-h-[800px]">
                <Table sx={{minWidth: 700}} aria-label="customized table" stickyHeader >
                    <TableHead>
                        <TableRow>
                            <StyledTableCell className="max-w-[200px]"><Checkbox id="check_all" checked={selectAll} onChange={(event) => onSelectAll(event.target.checked)} /><label htmlFor="check_all" className="cursor-pointer">Name</label></StyledTableCell>
                            <StyledTableCell>Website</StyledTableCell>
                            <StyledTableCell>Headline</StyledTableCell>
                            <StyledTableCell>Company</StyledTableCell>
                            <StyledTableCell>Education</StyledTableCell>
                            { !isFreeAccount && <StyledTableCell>LinkedIn</StyledTableCell>}
                            { isProAccount &&
                                <>
                                    <StyledTableCell>Email</StyledTableCell>
                                    <StyledTableCell>PhoneNumber</StyledTableCell>
                                    <StyledTableCell>Location</StyledTableCell>
                                    <StyledTableCell>Birthday</StyledTableCell>
                                    <StyledTableCell>Twitter</StyledTableCell>
                                    <StyledTableCell>About</StyledTableCell>
                                </>
                            }
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {leadItems.map((row, index) => (
                            <StyledTableRow key={index}>
                                <StyledTableCell className="overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">
                                    <Checkbox id={`lead_${row.id}`}
                                              checked={selectAll || selectedIds.includes(row.id)}
                                              onChange={(event) => onSelectItem(row.id, event.target.checked)} />
                                    <label htmlFor={`lead_${row.id}`} className="cursor-pointer">{row.scrapeLinkedinPersonItem.title}</label>
                                </StyledTableCell>
                                <StyledTableCell><a href={row.scrapeLinkedinPersonItem.website} target="_blank" className="underline text-blue-500">{row.scrapeLinkedinPersonItem.website}</a></StyledTableCell>
                                <StyledTableCell>{row.scrapeLinkedinPersonItem.headline}</StyledTableCell>
                                <StyledTableCell>{row.scrapeLinkedinPersonItem.company}</StyledTableCell>
                                <StyledTableCell>{row.scrapeLinkedinPersonItem.college}</StyledTableCell>
                                { !isFreeAccount && <StyledTableCell><a href={row.scrapeLinkedinPersonItem.linkedin} target="_blank" className="underline text-blue-500">{row.scrapeLinkedinPersonItem.linkedin}</a></StyledTableCell>}
                                { isProAccount &&
                                    <>
                                        <StyledTableCell className="text-center">{row.scrapeLinkedinPersonItem.email}</StyledTableCell>
                                        <StyledTableCell className="text-center">{row.scrapeLinkedinPersonItem.phoneNumber}</StyledTableCell>
                                        <StyledTableCell className="text-center">{row.scrapeLinkedinPersonItem.location}</StyledTableCell>
                                        <StyledTableCell className="text-center">{row.scrapeLinkedinPersonItem.birthday}</StyledTableCell>
                                        <StyledTableCell className="text-center">{row.scrapeLinkedinPersonItem.twitter}</StyledTableCell>
                                        <StyledTableCell className="text-center">{row.scrapeLinkedinPersonItem.description}</StyledTableCell>
                                    </>
                                }
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        )
    }

    const leadItems = items as Array<LeadListWebScraperItem>;

    return (
        <TableContainer component={Paper} className="overflow-y-auto max-h-[800px]">
            <Table sx={{minWidth: 700}} aria-label="customized table" stickyHeader >
                <TableHead>
                    <TableRow>
                        <StyledTableCell className="w-[200px]"><Checkbox id="check_all" checked={selectAll} onChange={(event) => onSelectAll(event.target.checked)} /><label htmlFor="check_all" className="cursor-pointer">Name</label></StyledTableCell>
                        <StyledTableCell>Website</StyledTableCell>
                        <StyledTableCell>PhoneNumber</StyledTableCell>
                        <StyledTableCell align="center">Email</StyledTableCell>
                        <StyledTableCell>Address</StyledTableCell>
                        { !isFreeAccount &&  <StyledTableCell>LinkedIn</StyledTableCell>}
                        { !isFreeAccount &&  <StyledTableCell>Facebook</StyledTableCell>}
                        { !isFreeAccount && <StyledTableCell>Twitter</StyledTableCell>}
                        { !isFreeAccount &&   <StyledTableCell>Instagram</StyledTableCell>}
                        { !isFreeAccount &&  <StyledTableCell>Telegram</StyledTableCell>}
                        { isProAccount &&
                            <>
                                <StyledTableCell>Category</StyledTableCell>
                                <StyledTableCell><Tooltip title="Indicates if the business has been seen running Ads on Yelp / Facebook / Instagram / Messenger / Adwords. In the version for registered users, these will be in separate columns." placement="top"><div>ADS</div></Tooltip></StyledTableCell>
                                <StyledTableCell><Tooltip title="Indicates if the business is using Facebook or Google Remarketing Pixel on their websites." placement="top"><div>{"</>"}</div></Tooltip></StyledTableCell>
                                <StyledTableCell><Tooltip title="Indicates if the business is using Wordpress" placement="top"><div><WordpressIcon className="h-5 w-5"/></div></Tooltip></StyledTableCell>
                                <StyledTableCell><Tooltip title="Indicates if the business is using Shopify" placement="top"><div><ShopifyIcon className="h-5 w-5"/></div></Tooltip></StyledTableCell>
                                <StyledTableCell><Tooltip title="Indicates if the busineses website is Mobile Friendly" placement="top"><div><PhoneAndroid sx={{ fontSize: 20 }} /></div></Tooltip></StyledTableCell>
                                <StyledTableCell><Tooltip title="Indicates google ranking" placement="top"><div className="flex gap-1"><Google sx={{ fontSize: 18 }} /> <SignalCellularAlt sx={{ fontSize: 20 }} /></div></Tooltip></StyledTableCell>
                                <StyledTableCell><Tooltip title="Indicates review score we can find on Google" placement="top"><div className="flex gap-1"><Google sx={{ fontSize: 18 }} /><Reviews sx={{ fontSize: 20 }} /></div></Tooltip></StyledTableCell>
                                <StyledTableCell><Tooltip title="Indicates if the business is using Google Analytics" placement="top"><div className="flex gap-1"><Google sx={{ fontSize: 18 }} /> <Analytics sx={{ fontSize: 20 }} /></div></Tooltip></StyledTableCell>
                                <StyledTableCell><Tooltip title="Indicates review score we can find on Facebook" placement="top"><div className="flex gap-1"><Facebook sx={{ fontSize: 20 }} /><Reviews sx={{ fontSize: 20 }} /></div></Tooltip></StyledTableCell>
                                <StyledTableCell><Tooltip title="Indicates if the business is using LinkedIn Analytics" placement="top"><div className="flex gap-1"><LinkedIn sx={{ fontSize: 20 }} /> <Analytics sx={{ fontSize: 20 }} /></div></Tooltip></StyledTableCell>
                            </>
                        }
                    </TableRow>
                </TableHead>
                <TableBody>
                    {leadItems.map((row, index) => (
                        <StyledTableRow key={index}>
                            <StyledTableCell className="overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">
                                <Checkbox id={`lead_${row.id}`}
                                          checked={selectAll || selectedIds.includes(row.id)}
                                          onChange={(event) => onSelectItem(row.id, event.target.checked)} />
                                <label htmlFor={`lead_${row.id}`} className="cursor-pointer">{row.scrapeItem.title}</label>
                            </StyledTableCell>
                            <StyledTableCell><a href={row.scrapeItem.website} target="_blank" className="underline text-blue-500">{row.scrapeItem.website}</a></StyledTableCell>
                            <StyledTableCell>{row.scrapeItem.phone}</StyledTableCell>
                            <StyledTableCell>{row.scrapeItem.email}</StyledTableCell>
                            <StyledTableCell>{row.scrapeItem.address}</StyledTableCell>
                            { !isFreeAccount && <StyledTableCell><a href={row.scrapeItem.linkedin} target="_blank" className="underline text-blue-500">{row.scrapeItem.linkedin}</a></StyledTableCell>}
                            { !isFreeAccount && <StyledTableCell><a href={row.scrapeItem.facebook} target="_blank" className="underline text-blue-500">{row.scrapeItem.facebook}</a></StyledTableCell>}
                            { !isFreeAccount && <StyledTableCell><a href={row.scrapeItem.twitter} target="_blank" className="underline text-blue-500">{row.scrapeItem.twitter}</a></StyledTableCell>}
                            { !isFreeAccount && <StyledTableCell><a href={row.scrapeItem.instagram} target="_blank" className="underline text-blue-500">{row.scrapeItem.instagram}</a></StyledTableCell>}
                            { !isFreeAccount && <StyledTableCell><a href={row.scrapeItem.telegram} target="_blank" className="underline text-blue-500">{row.scrapeItem.telegram}</a></StyledTableCell>}
                            { isProAccount &&
                                <>
                                    <StyledTableCell>{row.scrapeItem.category}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.scrapeItem.schema && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.scrapeItem.fbpixel && <Facebook sx={{ fontSize: 16, color: "#3b5998" }} />}{row.scrapeItem.gremarketing && <Google sx={{ fontSize: 16, color: "#EA4335" }} />}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.scrapeItem.usesWp && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.scrapeItem.usesShopify && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.scrapeItem.mobileFriendly && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.scrapeItem.googleRank}</StyledTableCell>
                                    <StyledTableCell>{row.scrapeItem.googlestars && <div className="text-center">{row.scrapeItem.googlestars}<Star sx={{ fontSize: 16, color: "#FFD700" }} />({row.scrapeItem.googlecount})</div>}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.scrapeItem.ganalytics && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                    <StyledTableCell>{row.scrapeItem.fbstars && <div  className="text-center">{row.scrapeItem.fbstars}<Star sx={{ fontSize: 16, color: "#FFD700" }} />({row.scrapeItem.fbcount})</div>}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.scrapeItem.lianalytics && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                </>
                            }
                        </StyledTableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}
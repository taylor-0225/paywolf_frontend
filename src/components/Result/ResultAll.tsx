import {
    Paper,
    Table,
    TableBody,
    TableCell,
    tableCellClasses,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip
} from "@mui/material";
import {ScrapeItemType, ScrapePlatformEnum} from "@/types";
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
import React from "react";
import {styled} from "@mui/styles";


const StyledTableCell = styled(TableCell)(({theme}) => ({
    [`&.${tableCellClasses.head}`]: {
        color: '#99B2C6',
        fontSize: 14,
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
    items: Array<ScrapeItemType>;
    isFreeAccount?: boolean;
    isProAccount?: boolean;
}

export const ResultAll = ({ items, isFreeAccount = false, isProAccount = true }: Props) => {
    return (
        <TableContainer component={Paper} className="overflow-y-auto max-h-[800px]">
            <Table sx={{minWidth: 700}} aria-label="customized table" stickyHeader >
                <TableHead>
                    <TableRow>
                        <StyledTableCell className="max-w-[200px]">Title</StyledTableCell>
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
                    {items.map((row, index) => (
                        <StyledTableRow key={index}>
                            <StyledTableCell className="overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">{row.title}</StyledTableCell>
                            <StyledTableCell><a href={row.website} target="_blank" className="underline text-blue-500">{row.website}</a></StyledTableCell>
                            <StyledTableCell>{row.phone}</StyledTableCell>
                            <StyledTableCell>{row.email}</StyledTableCell>
                            <StyledTableCell>{row.address}</StyledTableCell>
                            { !isFreeAccount && <StyledTableCell><a href={row.linkedin} target="_blank" className="underline text-blue-500">{row.linkedin}</a></StyledTableCell>}
                            { !isFreeAccount && <StyledTableCell><a href={row.facebook} target="_blank" className="underline text-blue-500">{row.facebook}</a></StyledTableCell>}
                            { !isFreeAccount && <StyledTableCell><a href={row.twitter} target="_blank" className="underline text-blue-500">{row.twitter}</a></StyledTableCell>}
                            { !isFreeAccount && <StyledTableCell><a href={row.instagram} target="_blank" className="underline text-blue-500">{row.instagram}</a></StyledTableCell>}
                            { !isFreeAccount && <StyledTableCell><a href={row.telegram} target="_blank" className="underline text-blue-500">{row.telegram}</a></StyledTableCell>}
                            { isProAccount &&
                                <>
                                    <StyledTableCell>{row.category}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.schema && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.fbpixel && <Facebook sx={{ fontSize: 16, color: "#3b5998" }} />}{row.gremarketing && <Google sx={{ fontSize: 16, color: "#EA4335" }} />}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.usesWp && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.usesShopify && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.mobileFriendly && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.googleRank}</StyledTableCell>
                                    <StyledTableCell>{row.googlestars && <div className="text-center">{row.googlestars}<Star sx={{ fontSize: 16, color: "#FFD700" }} />({row.googlecount})</div>}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.ganalytics && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                    <StyledTableCell>{row.fbstars && <div  className="text-center">{row.fbstars}<Star sx={{ fontSize: 16, color: "#FFD700" }} />({row.fbcount})</div>}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.lianalytics && <Check sx={{ fontSize: 16 }} />}</StyledTableCell>
                                </>
                            }
                        </StyledTableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}
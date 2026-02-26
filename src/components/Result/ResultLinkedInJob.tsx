import {
    Paper,
    Table,
    TableBody,
    TableCell,
    tableCellClasses,
    TableContainer,
    TableHead,
    TableRow
} from "@mui/material";
import {ScrapeLinkedInJobItemType} from "@/types";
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
    items: Array<ScrapeLinkedInJobItemType>;
    isFreeAccount?: boolean;
    isProAccount?: boolean;
}

export const ResultLinkedInJob = ({ items, isFreeAccount = false, isProAccount = true }: Props) => {
    return (
        <TableContainer component={Paper} className="overflow-y-auto max-h-[800px]">
            <Table sx={{minWidth: 700}} aria-label="customized table" stickyHeader >
                <TableHead>
                    <TableRow>
                        <StyledTableCell className="max-w-[200px]">Title</StyledTableCell>
                        <StyledTableCell>Company</StyledTableCell>
                        <StyledTableCell>Metadata</StyledTableCell>
                        { !isFreeAccount && <StyledTableCell>LinkedIn</StyledTableCell>}
                        { isProAccount &&
                            <>
                                <StyledTableCell>Short Description</StyledTableCell>
                                <StyledTableCell>Description</StyledTableCell>
                            </>
                        }
                    </TableRow>
                </TableHead>
                <TableBody>
                    {items.map((row, index) => (
                        <StyledTableRow key={index}>
                            <StyledTableCell className="overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">{row.title}</StyledTableCell>
                            <StyledTableCell>{row.company}</StyledTableCell>
                            <StyledTableCell>{row.metadata}</StyledTableCell>
                            { !isFreeAccount && <StyledTableCell><a href={row.linkedin} target="_blank" className="underline text-blue-500">{row.linkedin}</a></StyledTableCell>}
                            { isProAccount &&
                                <>
                                    <StyledTableCell className="text-center">{row.primaryDescription}</StyledTableCell>
                                    <StyledTableCell className="text-center">{row.description}</StyledTableCell>
                                </>
                            }
                        </StyledTableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}
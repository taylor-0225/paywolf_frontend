import {
    CampaignStatusEnum,
    CampaignStatusType,
    InvoiceState,
    RoleEnum,
    RoleType,
    ScrapeStatusEnum,
    ScrapeStatusType
} from "@/types";
import {COUNTRIES} from "@/utils/constants";
import FileSaver from "file-saver";

export function getResultStatusLabel(status: ScrapeStatusType) {
    switch (status) {
        case ScrapeStatusEnum.Processing:
            return "Processing";
        case ScrapeStatusEnum.Completed:
            return "Completed";
        case ScrapeStatusEnum.Failed:
            return "Failed";
        default:
            return "None";
    }
}

export function getCampaignStatusColor(status: CampaignStatusType) {
    switch (status) {
        case CampaignStatusEnum.Processing:
            return "#F8B917";
        case CampaignStatusEnum.Completed:
            return "#3FB8A9";
        case CampaignStatusEnum.Failed:
            return "#FA5757";
        case CampaignStatusEnum.Waiting:
            return "#3b54fa";
        case CampaignStatusEnum.Preparing:
            return "#282828";
        case CampaignStatusEnum.Paused:
            return "#282828";
        default:
            return "#e1e1e1";
    }
}

export function getCampaignStatusLabel(status: CampaignStatusType) {
    switch (status) {
        case CampaignStatusEnum.Processing:
            return "Processing";
        case CampaignStatusEnum.Completed:
            return "Completed";
        case CampaignStatusEnum.Failed:
            return "Failed";
        case CampaignStatusEnum.Waiting:
            return "Waiting";
        case CampaignStatusEnum.Preparing:
            return "Preparing";
        case CampaignStatusEnum.Paused:
            return "Paused";
        default:
            return "None";
    }
}


export function getResultStatusColor(status: ScrapeStatusType) {
    switch (status) {
        case ScrapeStatusEnum.Processing:
            return "#F8B917";
        case ScrapeStatusEnum.Completed:
            return "#3FB8A9";
        case ScrapeStatusEnum.Failed:
            return "#FA5757";
        default:
            return "#e1e1e1";
    }
}

export function getCountryLabel(code: string) {
    const country = COUNTRIES.find(c => c.code.toLowerCase() == code.toLowerCase());
    return country?.country ?? "None";
}

export function getCountryCode(str: string) {
    const cr = COUNTRIES.find(c => c.country.toLowerCase() == str.toLowerCase());
    return cr?.code ?? "None";
}

export function getTransactionStatusLabel(status: InvoiceState) {
    switch (status) {
        case InvoiceState.Paid:
            return "Paid";
        case InvoiceState.InProgress:
            return "In Progress";
        case InvoiceState.Canceled:
            return "Canceled";
        case InvoiceState.Failed:
            return "Failed";
        default:
            return "None";
    }
}

export function getTransactionStatusColor(status: InvoiceState) {
    switch (status) {
        case InvoiceState.Paid:
            return "#3FB8A9";
        case InvoiceState.Failed:
            return "#FA5757";
        case InvoiceState.Canceled:
            return "#ffd600";
        case InvoiceState.InProgress:
            return "#2c6cff";
        default:
            return "#e1e1e1";
    }
}

export function getCustomerStatusLabel(active: boolean) {
    if (active) {
        return "Active";
    }
    return "Deactivated";
}

export function getCustomerStatusColor(active: boolean) {
    if (active) {
        return "#3FB8A9";
    }
    return "#FA5757";
}

export function getRoleLabel(role: RoleType) {
    switch (role) {
        case RoleEnum.User:
            return "User";
        case RoleEnum.Admin:
            return "Admin";
        case RoleEnum.Staff:
            return "Staff";
        default:
            return "None";
    }
}

export function getRoleColor(role: RoleType) {
    switch (role) {
        case RoleEnum.User:
            return "#3FB8A9";
        case RoleEnum.Admin:
            return "#fa7d57";
        case RoleEnum.Staff:
            return "#facc57";
        default:
            return "None";
    }
}



export function timeDifference(target: Date) {
    if (!target) {
        return "";
    }

    const msPerMinute = 60 * 1000;
    const msPerHour = msPerMinute * 60;
    const msPerDay = msPerHour * 24;
    const msPerMonth = msPerDay * 30;
    const msPerYear = msPerDay * 365;

    const elapsed = new Date().getTime() - new Date(target).getTime();

    if (elapsed < msPerMinute) {
        return Math.round(elapsed / 1000) + " seconds ago";
    } else if (elapsed < msPerHour) {
        return Math.round(elapsed / msPerMinute) + " minutes ago";
    } else if (elapsed < msPerDay) {
        return Math.round(elapsed / msPerHour) + " hours ago";
    } else if (elapsed < msPerMonth) {
        return Math.round(elapsed / msPerDay) + " days ago";
    } else if (elapsed < msPerYear) {
        return Math.round(elapsed / msPerMonth) + " months ago";
    } else {
        return Math.round(elapsed / msPerYear) + " years ago";
    }
}

export function downloadXlsx(data: any, outputFile: string) {
    const blob = new Blob([data], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
    FileSaver.saveAs(blob, outputFile);
}

export const calculateIncreasePercent = (current: number, last: number) => {
    if (last == 0) return null;
    return Math.floor((current - last) * 100 / last) ?? 0;
}
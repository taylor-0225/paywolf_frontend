export enum ScrapeStatusEnum {
    Waiting = "waiting",
    Processing = "processing",
    Completed = "completed",
    Failed = "failed",
}

export type ScrapeStatusType = ScrapeStatusEnum.Waiting | ScrapeStatusEnum.Processing | ScrapeStatusEnum.Completed | ScrapeStatusEnum.Failed;

export enum ScrapePlatformEnum {
    Twitter = "twitter",
    All = "all",
    Facebook = "facebook",
    LinkedIn = "linkedin",
    Telegram = "telegram",
    Instagram = "instagram",
}

export enum SearchTypeEnum {
    Person = "person",
    Job = "job",
    Company = "company",
}

export type ScrapePlatformType =
    ScrapePlatformEnum.Twitter
    | ScrapePlatformEnum.All
    | ScrapePlatformEnum.Facebook
    | ScrapePlatformEnum.LinkedIn
    | ScrapePlatformEnum.Telegram
    | ScrapePlatformEnum.Instagram;

export type ScrapeType = {
    id: number;
    scrapeType: ScrapeTypeEnum;
    country: string;
    region: string;
    keyword: string;
    total: number;
    platform: ScrapePlatformType;
    searchType: SearchTypeEnum;
    status: ScrapeStatusType;
    createdAt: Date;
}

export type ScrapeItemType = {
    id: number;
    scrapeId: number;
    title: string;
    address: string;
    website: string;
    phone: string;
    email: string;
    linkedin: string;
    facebook: string;
    instagram: string;
    telegram: string;
    category: string;
    twitter: string;
    googlecount: number | null;
    googlestars: number | null;
    fbcount: number | null;
    fbstars: number | null;
    fbpixel: boolean;
    schema: boolean;
    ganalytics: boolean;
    lianalytics: boolean;
    gremarketing: boolean;
    usesWp: boolean;
    usesShopify: boolean;
    mobileFriendly: boolean;
    googleRank: number | null;
    igFollowers: number | null;
    igFollows: number | null;
    igIsBusiness: number | null;
    igMediaCount: number | null;
    createdAt: Date;
}

export type ScrapeLinkedInCompanyItemType = {
    id: number;
    scrapeId: number;
    title: string;
    category: string;
    website: string;
    address: string;
    image: string;
    linkedin: string;
    description: string;
    numEmployees: number;
    founded: string;
    companySize: string;
    specialties: string;
    createdAt: Date;
}

export type ScrapeLinkedInPersonItemType = {
    id: number;
    scrapeId: number;
    title: string;
    website: string;
    email: string;
    phoneNumber: string;
    twitter: string;
    linkedin: string;
    birthday: string;
    headline: string;
    company: string;
    college: string;
    location: string;
    description: string;
    createdAt: Date;
}

export type ScrapeLinkedInJobItemType = {
    id: number;
    scrapeId: number;
    title: string;
    company: string;
    metadata: string;
    primaryDescription: string;
    linkedin: string;
    description: string;
    createdAt: Date;
}

export interface CountryType {
    code: string;
    label: string;
    phone: string;
    suggested?: boolean;
}

export type TransactionType = {
    id: number;
    invoiceId: string;
    transactionId: string;
    productName: string;
    billingDate: Date;
    amount: number;
    creditsAmount: number;
    status: InvoiceState;
    paymentMethod: PaymentMethod;
    user: User;
}

export enum RoleEnum {
    User = "client",
    Admin = "admin",
    Staff = "staff",
}

export type RoleType = RoleEnum.User | RoleEnum.Admin | RoleEnum.Staff;

export type CustomerGrowthDataType = {
    x: string;
    LastYear: number;
    ThisYear: number;
}

export type User = {
    id: number;
    email: string;
    phone: string;
    firstName: string;
    lastName: string;
    imageUrl?: string;
    vatId?: string;
    company?: string;
    companyAddress?: string;
    registrationNumber?: string;
    companySite?: string;
    country: string;
    language: string;
    isSubscribed: boolean;
    isActive: boolean;
    isVerified: boolean;
    accessToken?: string;
    plan: number;
    credits: number;
    search: number;
    campaign: number;
    role: RoleType;
    customerType: CustomerType;
    createdAt: Date;
};

declare global {
    let Paddle: any;
}

export enum NotificationCategory {
    System = "system",
    Shipment = "shipment",
    Billing = "billing",
}

export type NotificationCategoryType =
    | NotificationCategory.System
    | NotificationCategory.Shipment
    | NotificationCategory.Billing;

export type Notification = {
    id: number;
    category: NotificationCategoryType;
    title: string;
    description: string;
    createdAt: Date;
};

export type LeadList = {
    id: number;
    userId: string;
    listName: string;
    keyword: string;
    country: string;
    region: string;
    regionCode: string;
    company: string;
    total: number;
    platform: ScrapePlatformType;
    createdAt: Date;
}

export type LeadListLinkedinItem = {
    id: number;
    leadListId: number;
    scrapeLinkedinPersonItemId: number;
    scrapeLinkedinPersonItem: ScrapeLinkedInPersonItemType;
    createdAt: Date;
}

export type LeadListWebScraperItem = {
    id: number;
    leadListId: number;
    scrapeItemId: number;
    scrapeItem: ScrapeItemType;
    createdAt: Date;
}

export enum CampaignStatusEnum {
    Preparing = "preparing",
    Waiting = "waiting",
    Processing = "processing",
    Completed = "completed",
    Failed = "failed",
    Paused = "paused",
}

export type CampaignStatusType = CampaignStatusEnum.Preparing | CampaignStatusEnum.Waiting | CampaignStatusEnum.Processing | CampaignStatusEnum.Completed | CampaignStatusEnum.Failed | CampaignStatusEnum.Paused;

export type CampaignType = {
    id: number;
    userId: number;
    leadListId: number;
    name: string;
    subject: string;
    message: string;
    strategy: CampaignStrategy;
    total: number;
    connected: number;
    done: number;
    status: CampaignStatusEnum;
    createdAt: Date;
}

export enum ScrapeTypeEnum {
    Leads,
    Company,
}

export enum CampaignStrategy {
    Email = "email",
    LinkedinInvite = "connect_on_linkedin",
    LinkedinMessage = "message_on_linkedin",
    LinkedinFollow = "follow_on_linkedin",
}

export enum CustomerType {
    Company = "company",
    Individual = "individual",
}

export enum PlanEnum {
    Free = "free",
    Ultimate = "ultimate",
}

export type PlanType = PlanEnum.Free | PlanEnum.Ultimate;

export type FreePackageType = {
    dailyCredits: number;
    dailySearch: number;
    dailyCampaign: number;
    description: string;
}

export type UltimatePackageType = {
    price: number;
    dailySearch: number;
    dailyCampaign: number;
    description: string;
    wireLink: string;
    cryptoLink: string;
}

export enum PaymentMethod {
    WireTransfer = "wire",
    Card = "card",
    Crypto = "crypto"
}

export enum InvoiceState {
    InProgress = "in_progress",
    Paid = 'paid',
    Canceled = 'canceled',
    Failed = 'failed',
}

export type BillingAddressType = {
    id: number;
    firstName: string;
    lastName: string;
    country: string;
    address: string;
    vatId: string;
    phone: string;
    companyName: string;
    companyAddress: string;
    companyWebsite: string;
    registrationNumber: string;
    contactPersonName: string;
    isActive: boolean;
}
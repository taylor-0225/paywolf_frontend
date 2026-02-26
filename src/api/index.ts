import axios from "axios";
import { BACKEND_API_URL } from "@/config";
import { getAccessToken } from "@/auth";
import {CampaignStrategy} from "@/types";

export class Apis {
    static setAuthToken(token: string) {
        if (token) {
            // console.log("set header token", token);
            axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        } else {
            delete axios.defaults.headers.common["Authorization"];
        }
    }

    static async _getCall(path: string, config?: any) {
        try {
            if (config) {
                const res = await axios.get(`${BACKEND_API_URL}${path}`, config);
                return {success: true, data: res.data};
            } else {
                const res = await axios.get(`${BACKEND_API_URL}${path}`);
                return {success: true, data: res.data};
            }
        } catch (e: any) {
            if (e.response?.status != 404) {
                return {success: false, error_message: e.response.data.message};
            } else {
                console.error("Backend API call failed:", e);
            }
        }
        return {success: false, error_message: "Can not connect to server!"};
    }

    static async _postCall(path: string, payload: any) {
        try {
            const res = await axios.post(`${BACKEND_API_URL}${path}`, payload);
            return {success: true, data: res.data};
        } catch (e: any) {
            if (e.response?.status != 404) {
                return {success: false, error_message: e.response.data.message};
            } else {
                console.error("Backend API call failed:", e);
            }
        }
        return {success: false, error_message: "Can not connect to server!"};
    }

    static async _postFormCall(path: string, payload: any) {
        try {
            const res = await axios.post(`${BACKEND_API_URL}${path}`, payload, { headers: {"Content-Type": "multipart/form-data"}});
            return {success: true, data: res.data};
        } catch (e: any) {
            if (e.response?.status != 404) {
                return {success: false, error_message: e.response.data.message};
            } else {
                console.error("Backend API call failed:", e);
            }
        }
        return {success: false, error_message: "Can not connect to server!"};
    }

    static async _putCall(path: string, payload: any) {
        try {
            const res = await axios.put(`${BACKEND_API_URL}${path}`, payload);
            return {success: true, data: res.data};
        } catch (e: any) {
            if (e.response?.status != 404) {
                return {success: false, error_message: e.response.data.message};
            } else {
                console.error("Backend API call failed:", e);
            }
        }
        return {success: false, error_message: "Can not connect to server!"};
    }

    static async _putFormCall(path: string, payload: any) {
        try {
            const res = await axios.put(`${BACKEND_API_URL}${path}`, payload, { headers: {"Content-Type": "multipart/form-data"}});
            return {success: true, data: res.data};
        } catch (e: any) {
            if (e.response?.status != 404) {
                return {success: false, error_message: e.response.data.message};
            } else {
                console.error("Backend API call failed:", e);
            }
        }
        return {success: false, error_message: "Can not connect to server!"};
    }


    /**
     * login with email
     * /api/auth/login
     * **/
    static async signIn(email: string, password: string, captcha: string) {
        const path = `/auth/login`;
        return this._postCall(path, {email, password, captcha});
    }

    /**
     * login with Google
     * /api/auth/login_with_google
     * **/
    static async signInWithGoogle(accessToken: string) {
        const path = `/auth/login_with_google`;
        return this._postCall(path, {accessToken});
    }

    /**
     * login with Facebook
     * /api/auth/login_with_facebook
     * **/
    static async signInWithFacebook(accessToken: string) {
        const path = `/auth/login_with_facebook`;
        return this._postCall(path, {accessToken});
    }

    /**
     * register new user
     * /api/auth/register
     * **/
    static async register(payload: any) {
        const path = `/auth/register`;
        return this._postCall(path, payload);
    }

    /**
     * Fetch profile with auth_token
     * /api/auth/me
     */
    static async me() {
        const path = `/auth/me`;
        return this._getCall(path);
    }

    /**
     * Send SMS Verification Code
     * /api/auth/send_sms
     */
    static async sendSMS() {
        return this._postCall(`/auth/send_sms`, {});
    }


    /**
     * Verify SMS Code
     * /api/auth/verify_code
     */
    static async verifyCode(code: string) {
        return this._postCall(`/auth/verify_code`, {code});
    }

    /**
     * Send email for resetting password
     * @param email
     */
    static async resetPassword(email: string) {
        return this._postCall(`/auth/reset`, {email});
    }

    /**
     * Confirm to reset password
     * @param token
     * @param password
     */
    static async confirmResetPassword(token: string, password: string) {
        return this._postCall(`/auth/confirm_reset`, {token, password});
    }

    /**
     * change password
     * @param oldPassword
     * @param password
     */
    static async changePassword(oldPassword: string, password: string) {
        return this._postCall(`/auth/change_password`, {oldPassword, password});
    }

    static async getProfile() {
        const path = `/user`;
        return this._getCall(path);
    }

    /**
     * add new user
     * /api/user/add
     * **/
    static async addProfile(payload: any) {
        const path = `/user/add`;
        return this._postCall(path, payload);
    }

    /**
     * Update profile data
     * @param profileData
     */
    static async updateProfile(profileData: any) {
        const path = `/user/update`;
        return this._postCall(path, profileData);
    }

    /**
     * Get clients by admin
     */
    static async getClients(page: number) {
        return this._getCall(`/user/clients?page=${page}`);
    }

    static async fetchInvoiceItems(page: number, stripeInvoiceId?: string) {
        let path = `/invoice/invoice_items?page=${page}`;
        if (stripeInvoiceId) {
            path = path + `&stripeInvoiceId=${stripeInvoiceId}`;
        }
        return this._getCall(path);
    }

    static async fetchClientInvoiceItems(page: number, stripeInvoiceId?: string) {
        let path = `/invoice/client_invoice_items?page=${page}`;
        if (stripeInvoiceId) {
            path = path + `&stripeInvoiceId=${stripeInvoiceId}`;
        }
        return this._getCall(path);
    }

    /**
     * Get summary with date range
     */
    static async getDashboardSummary() {
        const path = `/user/dashboard_summary`;
        return this._getCall(path);
    }

    /**
     * Delete user notification by id
     * @param notificationId
     */
    static async deleteNotification(notificationId: number) {
        return this._postCall(`/user/notification/delete/${notificationId}`, {});
    }

    /**
     * Delete all user notifications
     */
    static async deleteAllNotifications() {
        return this._postCall(`/user/notification/clear_all`, {});
    }

    static async getNotificationSettings() {
        return this._getCall('/user/notification/settings');
    }

    static async setNotificationSettings(payload: any) {
        return this._postCall('/user/notification/settings', payload);
    }

    static async getScrapes(page: number) {
        return this._getCall(`/scrape?page=${page}`);
    }

    static async getScrape(scrapeId: number) {
        return this._getCall(`/scrape/${scrapeId}`);
    }

    static async getScrapeItems(scrapeId: number, page: number, limit: number, search: string) {
        let path = `/scrape/${scrapeId}/items?page=${page}&limit=${limit}`;
        if (search) {
           path += `&search=${search}`
        }
        return this._getCall(path);
    }

    static async startScrapping(payload: any) {
        return this._postCall('/scrape/start', payload);
    }

    static async stopScrapping(scrapeId: number) {
        return this._postCall(`/scrape/${scrapeId}/stop`, {});
    }

    static async getScrapeDownloadFile() {
        return this._getCall('/scrape/download', { responseType: "arraybuffer", headers: {'Content-Type': 'blob'} });
    }

    static async getScrapeItemsDownloadFile(id: number) {
        return this._getCall(`/scrape/${id}/download`, { responseType: "arraybuffer", headers: {'Content-Type': 'blob'} });
    }

    static async searchLeads(payload: any) {
        return this._postCall(`/scrape/lead/search`, payload);
    }

    static async getAdminSummary(mode: string) {
        return this._getCall(`/dashboard/admin_summary?mode=${mode}`);
    }

    static async getCustomerSummary() {
        return this._getCall(`/user/admin_summary`);
    }

    static async getCustomerList(search: string, page: number, orderBy: string) {
        let path = `/user/list?page=${page}&orderBy=${orderBy}`
        if(search) {
            path += `&search=${search}`
        }
        return this._getCall(path);
    }

    static async deleteCustomer(id: number) {
        return this._postCall(`/user/${id}/delete`, {});
    }

    static async updateCustomer(id: number, payload: any) {
        return this._postCall(`/user/${id}/update`, payload);
    }

    static async getDownloadCustomerListFile(search: string, orderBy: string) {
        let path = `/user/list/download?orderBy=${orderBy}`
        if(search) {
            path += `&search=${search}`
        }
        return this._getCall(path, { responseType: "arraybuffer", headers: {'Content-Type': 'blob'} });
    }

    static async getSalesSummary(mode: string) {
        return this._getCall(`/sales/summary?mode=${mode}`);
    }

    static async getSalesHistory(mode: string, page: number, limit?: number, search?: string) {
        let path = `/sales/history?mode=${mode}&page=1`;
        if (limit) {
            path += `&limit=${limit}`;
        }
        if (search) {
            path += `&search=${search}`;
        }
        return this._getCall(path);
    }

    static async getSalesClientHistory(mode: string, page: number, limit?: number) {
        let path = `/sales/history/client?mode=${mode}&page=1`;
        if (limit) {
            path += `&limit=${limit}`;
        }
        return this._getCall(path);
    }

    static async getRecentSales() {
        return this._getCall("/sales/recent");
    }

    static async getNotifications() {
        return this._getCall("/user/notifications");
    }

    static async getDownloadSalesHistoryFile() {
        return this._getCall("/sales/history/download", { responseType: "arraybuffer", headers: {'Content-Type': 'blob'} });
    }

    static async getInvoiceUrl(transactionId: string){
        return this._getCall(`/sales/invoice/${transactionId}`);
    }

    static async getScrapeSettings() {
        return this._getCall(`/user/social_settings`);
    }

    static async setScrapeSettings(payload: any) {
        return this._postCall(`/user/social_settings`, payload);
    }

    static async getLeadList(page: number, limit: number) {
        return this._getCall(`/scrape/lead/list?page=${page}&limit=${limit}`);
    }

    static async createLeadList(payload: any) {
        return this._postCall(`/scrape/lead/list`, payload);
    }

    static async deleteLeadList(id: number) {
        return this._postCall(`/scrape/lead/list/${id}/delete`, {});
    }

    static async getLeadListItems(leadListId: number, page: number, limit: number, search: string) {
        let path = `/scrape/lead/${leadListId}/items?page=${page}&limit=${limit}`;
        if (search) {
            path += `&search=${search}`
        }
        return this._getCall(path);
    }

    static async getCampaigns(page: number, limit: number, search: string) {
        let path = `/campaign?page=${page}&limit=${limit}`;
        if (search) {
            path = path + `&search=${search}`;
        }
        return this._getCall(path);
    }

    static async getCampaign(id: number) {
        return this._getCall(`/campaign?id=${id}`);
    }

    static async saveCampaign(payload: any) {
        return this._postCall(`/campaign`, payload);
    }

    static async changeCampaign(id: number, run: boolean) {
        return this._postCall(`/campaign/${id}`, { run });
    }

    static async generateMessageByChatGpt(strategy: CampaignStrategy, message: string) {
        return this._postCall(`/campaign/message_with_ai`, { strategy, message });
    }

    static async getPaddlePriceId(euroAmount: number) {
        return this._postCall(`/payments/get_paddle_price_id`, { euroAmount });
    }

    static async createPaddlePayment(payload: any) {
        return this._postCall('/payments/create_paddle_payment', payload);
    }

    static async getPlans() {
        return this._getCall("/payments/plans");
    }

    static async setPlan(planType: string, payload: any) {
        return this._postCall(`/payments/plans/${planType}`, payload);
    }

    static async getBillingAddresses() {
        return this._getCall("/payments/billingAddresses");
    }

    static async addBillingAddress(payload: any) {
        return this._postCall(`/payments/billingAddresses`, payload);
    }

    static async updateBillingAddress(payload: any) {
        return this._putCall(`/payments/billingAddresses`, payload);
    }

    static async getBilling(billingId: any) {
        return this._getCall(`/payments/billing/${billingId}`);
    }

    static async addBilling(payload: any) {
        return this._postFormCall(`/payments/billing`, payload);
    }

    static async updateBilling(payload: any) {
        return this._putFormCall(`/payments/billing`, payload);
    }
}

const accessToken = getAccessToken();
if (accessToken) {
    // axios set bearer token
    Apis.setAuthToken(accessToken);
}

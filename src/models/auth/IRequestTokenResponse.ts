export interface IRequestTokenResponse {
    success: boolean;
    expires_at?: string;
    request_token?: string;
    status_message?: string;
    status_code?: number;
}

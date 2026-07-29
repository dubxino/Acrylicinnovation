import type { Models } from "node-appwrite";

export type EnquiryStatus = "new" | "contacted" | "closed" | "spam";
export type EnquiryEmailStatus = "pending" | "sent" | "failed";

export type EnquiryRowData = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  projectLocation: string;
  message: string;
  sourcePage: string;
  status: EnquiryStatus;
  emailStatus: EnquiryEmailStatus;
  ipHash: string;
  userAgent: string;
  consent: boolean;
  createdAt: string;
};

export type EnquiryRow = Models.Row & EnquiryRowData;

export type EnquiryApiSuccess = {
  ok: true;
  reference: string;
};

export type EnquiryApiErrorCode =
  | "INVALID_REQUEST"
  | "INVALID_CONTENT_TYPE"
  | "PAYLOAD_TOO_LARGE"
  | "RATE_LIMITED"
  | "SERVICE_UNAVAILABLE";

export type EnquiryApiError = {
  ok: false;
  code: EnquiryApiErrorCode;
  message: string;
  fieldErrors?: Record<string, string[]>;
};

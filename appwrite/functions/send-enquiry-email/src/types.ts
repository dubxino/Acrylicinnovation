import type { Models } from "node-appwrite";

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
  status: "new" | "contacted" | "closed" | "spam";
  emailStatus: EnquiryEmailStatus;
  ipHash: string;
  userAgent: string;
  consent: boolean;
  createdAt: string;
};

export type EnquiryRow = Models.Row & EnquiryRowData;

export type FunctionRequest = {
  method: string;
  bodyJson: unknown;
  headers: Record<string, string | undefined>;
};

export type FunctionResponse = {
  json: (
    body: Record<string, unknown>,
    statusCode?: number,
    headers?: Record<string, string>,
  ) => unknown;
};

export type FunctionContext = {
  req: FunctionRequest;
  res: FunctionResponse;
  log: (message: string) => void;
  error: (message: string) => void;
};

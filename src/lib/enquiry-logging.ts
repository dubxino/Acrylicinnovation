import "server-only";

type EnquiryLogDetails = {
  reference?: string;
  reason?: string;
  emailQueued?: boolean;
};

function safeErrorType(error: unknown) {
  const name = error instanceof Error ? error.name : "UnknownError";
  return /^[A-Za-z][A-Za-z0-9._-]{0,79}$/.test(name)
    ? name
    : "Error";
}

export function logEnquiryEvent(
  event: string,
  details: EnquiryLogDetails = {},
) {
  console.info(
    JSON.stringify({
      scope: "website-enquiry",
      event,
      ...details,
      timestamp: new Date().toISOString(),
    }),
  );
}

export function logEnquiryFailure(event: string, error: unknown) {
  console.error(
    JSON.stringify({
      scope: "website-enquiry",
      event,
      errorType: safeErrorType(error),
      timestamp: new Date().toISOString(),
    }),
  );
}

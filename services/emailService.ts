interface SendEmailResponse {
  message: string;
}

/**
 * Sends a bulk email request to the backend serverless function.
 */
export const sendBulkEmails = async (
  recipients: string[],
  subject: string,
  htmlBody: string
): Promise<SendEmailResponse> => {
  console.log("Sending real email request to /api/send-emails");

  const response = await fetch('/api/send-emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ recipients, subject, htmlBody }),
  });

  if (!response.ok) {
    let errorMessage = `Server responded with status: ${response.status}`;
    try {
        const errorData = await response.json();
        errorMessage = errorData.message || JSON.stringify(errorData);
    } catch (e) {
        // If parsing JSON fails, the response might be HTML or plain text from a server crash
        const textError = await response.text();
        errorMessage = `Failed to parse server error response. Response: ${textError.substring(0, 500)}`;
    }
    throw new Error(errorMessage);
  }

  return await response.json();
};

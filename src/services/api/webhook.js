import axios from "axios";

const webhookUrl = import.meta.env.VITE_WEBHOOK;

export const saveSegment = async (data) => {
  try {
    console.log("Sending data to:", webhookUrl);
    console.log("Payload:", data);

    const response = await axios.post(webhookUrl, data, {
      headers: { "Content-Type": "application/json" },
    });

    console.log("Data sent successfully:", response);
    return response;
  } catch (error) {
    if (error.response) {
      console.error(
        "Failed to send data:",
        error.response.status,
        error.response.statusText,
        error.response.data
      );
    } else {
      console.error("Error sending data:", error.message);
    }
  }
};

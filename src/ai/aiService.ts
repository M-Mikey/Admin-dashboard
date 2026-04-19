import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export const askAI = async (message: string, context: any) => {
  try {
    const res = await axios.post(`${API_URL}/ai`, {
      message,
      context,
    });

    return res.data;
  } catch (err) {
    console.error(err);
    return { reply: "AI error", action: "NONE" };
  }
};
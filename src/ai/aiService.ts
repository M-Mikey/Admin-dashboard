import axios from "axios";

export const askAI = async (message: string, context: any) => {
  try {
    const res = await axios.post("http://localhost:5000/ai", {
      message,
      context,
    });

    return res.data;
  } catch (err) {
    console.error(err);
    return { reply: "AI error" };
  }
};
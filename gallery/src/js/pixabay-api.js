



import axios from "axios";

const BASE_URL = "https://pixabay.com/api/";
const API_KEY = "52890417-2c33cb45fc1fe888a841f5468";

export async function getImagesByQuery(query) {
  try {
    const params = {
      key: API_KEY,
      q: query,
      image_type: "photo",
      orientation: "horizontal",
      safesearch: true,
    };

    const response = await axios.get(BASE_URL, { params });
    return response.data;
  } catch (error) {
    console.error("Помилка запиту:", error.message);
    throw error;
  }
}


import api from "../config/private";
import { createApiError } from "../utils/apiError";

export const getFavorites = async () => {
  try {
    return await api.get("/favorite");
  } catch (error) {
    console.error(`Error fetching favorites ${error.message}`);
    throw createApiError(error);
  }
};

export const toggleFavorites = async (productId) => {
  try {
    const { data } = await api.post(`/favorite/toggle`, { productId });
    return data;
  } catch (error) {
    console.error(`Error toggling favorite ${error.message}`);
    throw new Error("Error trying to toggle favorites");
  }
};

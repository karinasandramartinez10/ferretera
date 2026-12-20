import { api } from "../config";
import { createApiError } from "../utils/apiError";

export const getProductModels = async (brandId) => {
  try {
    const { data } = await api.get("/productModels", {
      params: brandId ? { brandId } : {},
    });
    return data;
  } catch (error) {
    throw createApiError(error);
  }
};

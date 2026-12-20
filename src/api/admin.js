import privateApi from "../config/private";
import { createApiError } from "../utils/apiError";

export const postProduct = async (formData) => {
  try {
    const resp = await privateApi.post("/product", formData);
    return resp;
  } catch (error) {
    throw createApiError(error);
  }
};

export const postBulkCSV = async (formData) => {
  try {
    const resp = await privateApi.post("/product/bulk-csv", formData);
    return resp;
  } catch (error) {
    throw error;
  }
};

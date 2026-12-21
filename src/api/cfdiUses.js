import { api } from "../config";
import { createApiError } from "../utils/apiError";

export const getCfdiUses = async (options = {}) => {
  try {
    const { data } = await api.get("/cfdi-uses", { signal: options.signal });
    return Array.isArray(data?.data) ? data.data : data;
  } catch (error) {
    if (error.code === "ERR_CANCELED") return [];
    throw createApiError(error);
  }
};
export default getCfdiUses;

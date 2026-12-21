import { api } from "../config";
import { createApiError } from "../utils/apiError";

export const getMeasures = async () => {
  try {
    const { data } = await api.get("/measures");
    return data;
  } catch (error) {
    throw createApiError(error);
  }
};

import api from "@/shared/api/axios.config";

export const actasApi = {
  getAllRecords: async (): Promise<any> => {
    const { data } = await api.get("/actas/records");
    return data;
  },
};
import api from "@/shared/api/axios.config";

export const actasApi = {
  getAllRecords: async (): Promise<any> => {
    const { data } = await api.get("http://127.0.0.1:3000/api/actas/records");
    return data;
  },
};

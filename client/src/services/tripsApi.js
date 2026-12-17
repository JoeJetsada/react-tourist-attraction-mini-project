import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4001";

export async function getTrips(keywords, signal) {
  const response = await axios.get(`${API_URL}/trips`, {
    params: { keywords: keywords.trim() },
    signal,
  });

  return response.data.data;
}

export function isCancelledRequest(error) {
  return axios.isCancel(error);
}

export function getRequestErrorMessage(error) {
  return (
    error.response?.data?.message ||
    "ไม่สามารถโหลดข้อมูลสถานที่ท่องเที่ยวได้"
  );
}

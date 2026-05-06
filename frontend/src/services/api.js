import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "/api";
const http = axios.create({ baseURL, timeout: 30_000 });

export const getHealth          = ()       => http.get("/health");
export const getSupervisedData  = ()       => http.get("/data/supervised");
export const getUnsupervisedData= ()       => http.get("/data/unsupervised");
export const postPredict        = (body)   => http.post("/predict", body);
export const postCluster        = (body)   => http.post("/cluster", body);

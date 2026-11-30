import axios from "axios";
import { EQUIPMENT_API_BASE } from "./apiConfig";

const apiConfig = {
    withCredentials: true,
};

const equipmentRequest = axios.create({
    baseURL: EQUIPMENT_API_BASE,
    withCredentials: true,
});

/* ========================================================= */
/* ТИПЫ ОБОРУДОВАНИЯ                                        */
/* ========================================================= */

export const getEquipmentTypes = async () => {
    const { data } = await equipmentRequest.get("/types", apiConfig);
    return data;
};

export const getEquipmentType = async (id) => {
    const { data } = await equipmentRequest.get(`/types/${id}`, apiConfig);
    return data;
};

export const createEquipmentType = async (payload) => {
    const { data } = await equipmentRequest.post("/types", payload, apiConfig);
    return data;
};

export const updateEquipmentType = async (id, payload) => {
    const { data } = await equipmentRequest.put(
        `/types/${id}`,
        payload,
        apiConfig
    );

    return data;
};

export const deleteEquipmentType = async (id) => {
    await equipmentRequest.delete(`/types/${id}`, apiConfig);
};

/* ========================================================= */
/* КАТАЛОГ ОБОРУДОВАНИЯ                                     */
/* ========================================================= */

export const getEquipmentCatalog = async () => {
    const { data } = await equipmentRequest.get("/catalog", apiConfig);
    return data;
};

export const getEquipmentCatalogItem = async (id) => {
    const { data } = await equipmentRequest.get(`/catalog/${id}`, apiConfig);
    return data;
};

export const createEquipmentCatalogItem = async (payload) => {
    const { data } = await equipmentRequest.post(
        "/catalog",
        payload,
        apiConfig
    );

    return data;
};

export const updateEquipmentCatalogItem = async (id, payload) => {
    const { data } = await equipmentRequest.put(
        `/catalog/${id}`,
        payload,
        apiConfig
    );

    return data;
};

export const deleteEquipmentCatalogItem = async (id) => {
    await equipmentRequest.delete(`/catalog/${id}`, apiConfig);
};

/* ========================================================= */
/* МОЁ ОБОРУДОВАНИЕ                                         */
/* ========================================================= */

export const getMyEquipment = async () => {
    const { data } = await equipmentRequest.get("/my", apiConfig);
    return data;
};

export const getMyEquipmentItem = async (id) => {
    const { data } = await equipmentRequest.get(`/my/${id}`, apiConfig);
    return data;
};

export const createMyEquipment = async (payload) => {
    const { data } = await equipmentRequest.post("/my", payload, apiConfig);
    return data;
};

export const updateMyEquipment = async (id, payload) => {
    const { data } = await equipmentRequest.put(
        `/my/${id}`,
        payload,
        apiConfig
    );

    return data;
};

export const deleteMyEquipment = async (id) => {
    await equipmentRequest.delete(`/my/${id}`, apiConfig);
};
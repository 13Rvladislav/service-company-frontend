import axios from "axios";
import { AUTH_API_ROOT } from "./apiConfig";

const AUTH_API_URL = AUTH_API_ROOT;

const apiConfig = {
    withCredentials: true,
};

/**
 * Получить пользователей определённой роли.
 */
export const getUsersByRole = async (role) => {
    const { data } = await axios.get(
        `${AUTH_API_URL}/admin/users`,
        {
            ...apiConfig,
            params: { role },
        }
    );

    return data;
};

/**
 * Получить полную карточку пользователя.
 */
export const getUserCard = async (id) => {
    const { data } = await axios.get(
        `${AUTH_API_URL}/admin/users/${id}`,
        apiConfig
    );

    return data;
};

/**
 * Заблокировать / разблокировать пользователя.
 *
 * enabled = false -> блокировка
 * enabled = true  -> разблокировка
 */
export const setUserStatus = async (id, enabled) => {
    const { data } = await axios.patch(
        `${AUTH_API_URL}/admin/users/${id}/status`,
        null,
        {
            ...apiConfig,
            params: { enabled },
        }
    );

    return data;
};

/**
 * Создать клиента.
 */
export const createClient = async (payload) => {
    const { data } = await axios.post(
        `${AUTH_API_URL}/auth/register`,
        payload,
        apiConfig
    );

    return data;
};

/**
 * Создать сотрудника.
 *
 * ENGINEER
 * DISPATCHER
 * ADMIN
 */
export const createEmployee = async (payload) => {
    const { data } = await axios.post(
        `${AUTH_API_URL}/admin/employees`,
        payload,
        apiConfig
    );

    return data;
};

/**
 * Удаление учётной записи.
 */
export const deleteUser = async (id) => {
    await axios.delete(
        `${AUTH_API_URL}/admin/users/${id}`,
        apiConfig
    );
};

export const updateUser = async (id, payload) => {
    const { data } = await axios.put(
        `${AUTH_API_URL}/admin/users/${id}`,
        payload,
        apiConfig
    );

    return data;
};
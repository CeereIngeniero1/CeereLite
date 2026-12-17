import { servidor, port } from '../config/config';

const baseUrl = `http://${servidor}:${port}`;
const DEFAULT_TIMEOUT_MS = 30000;

/**
 * Fetch con abort por tiempo máximo (evita colgados indefinidos).
 * @param {string} url
 * @param {RequestInit} [options]
 * @param {number} [timeoutMs]
 */
async function fetchWithTimeout(url, options = {}, timeoutMs = DEFAULT_TIMEOUT_MS) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeoutMs);
    try {
        return await fetch(url, { ...options, signal: controller.signal });
    } finally {
        clearTimeout(id);
    }
}

export const loginUser = async (username, password) => {
    try {
        const response = await fetchWithTimeout(`${baseUrl}/api/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Error en la solicitud:', errorText);
            throw new Error(`Error: ${errorText}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error en el inicio de sesión:', error);
        throw error;
    }
};

export const fetchData = async (endpoint) => {
    try {
        const response = await fetchWithTimeout(`${baseUrl}/api${endpoint}`);
        if (!response.ok) {
            throw new Error(`Error al obtener datos de ${endpoint}: ${response.statusText}`);
        }
        return response.json();
    } catch (error) {
        console.error('Error en fetchData:', error);
        throw error;
    }
};

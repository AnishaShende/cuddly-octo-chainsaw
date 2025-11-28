import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const processInput = async (text: string, context: any = {}) => {
    try {
        const response = await api.post('/process', { text, context });
        return response.data;
    } catch (error) {
        console.error('Error processing input:', error);
        throw error;
    }
};

export const createTransaction = async (data: {
    user_id: string;
    merchant: string;
    amount: number;
    date?: string;
    source?: string;
    raw_text?: string;
}) => {
    try {
        const response = await api.post('/transactions', data);
        return response.data;
    } catch (error) {
        console.error('Error creating transaction:', error);
        throw error;
    }
};

export const getTransactions = async (userId: string, limit: number = 50) => {
    try {
        const response = await api.get(`/transactions/${userId}`, { params: { limit } });
        return response.data;
    } catch (error) {
        console.error('Error fetching transactions:', error);
        throw error;
    }
};

export const uploadFile = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await api.post('/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error uploading file:', error);
        throw error;
    }
};

export default api;

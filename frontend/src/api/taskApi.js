import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000/api',
});

export async function fetchTasks() {
    const response = await api.get('/tasks');
    return response.data;
}

export async function addTask(task) {
    const response = await api.post('/tasks', task);
    return response.data;
}

export async function deleteTask(id) {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
}

export async function updateTask(id, task) {
    const response = await api.put(`/tasks/${id}`, task);
    return response.data;
}

export async function markAsDone(id) {
    const response = await api.patch(`/tasks/${id}/status`, { status: 'DONE' });
    return response.data;
}

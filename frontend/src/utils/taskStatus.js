export function getDisplayStatus(task) {
    const now = new Date();
    const deadline = new Date(task.deadline);

    if (now < deadline) {
        return 'In Progress';
    }
    return task.status === 'DONE' ? 'Achieved' : 'Failed';
}

export const displayStatusColor = {
    'In Progress': 'info',
    Achieved: 'success',
    Failed: 'error',
};

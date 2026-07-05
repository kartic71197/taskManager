import { useCallback, useEffect, useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { fetchTasks, deleteTask, markAsDone } from '../api/taskApi';
import { getDisplayStatus, displayStatusColor } from '../utils/taskStatus';
import AddTaskForm from './AddTaskForm';
import EditTaskDialog from './EditTaskDialog';

function TaskList() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingTask, setEditingTask] = useState(null);

    const loadTasks = useCallback(() => {
        setLoading(true);
        fetchTasks()
            .then(setTasks)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    async function handleDelete(id) {
        try {
            await deleteTask(id);
            setTasks((prev) => prev.filter((task) => task._id !== id));
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        }
    }

    async function handleMarkAsDone(id) {
        try {
            const updated = await markAsDone(id);
            setTasks((prev) => prev.map((task) => (task._id === id ? updated : task)));
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        }
    }

    function handleUpdated() {
        setEditingTask(null);
        loadTasks();
    }

    return (
        <>
            <AddTaskForm onAdded={loadTasks} />

            {loading && <CircularProgress />}
            {!loading && error && <Typography color="error">Error: {error}</Typography>}
            {!loading && !error && tasks.length === 0 && <Typography>No tasks found!</Typography>}
            {!loading && !error && tasks.length > 0 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Title</TableCell>
                                <TableCell>Description</TableCell>
                                <TableCell>Deadline</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tasks.map((task) => {
                                const displayStatus = getDisplayStatus(task);
                                return (
                                    <TableRow key={task._id}>
                                        <TableCell>{task.title}</TableCell>
                                        <TableCell>{task.description}</TableCell>
                                        <TableCell>
                                            {new Date(task.deadline).toLocaleDateString()}
                                            <br />
                                            <Chip
                                                label={displayStatus}
                                                color={displayStatusColor[displayStatus]}
                                                size="small"
                                                sx={{ mt: 0.5 }}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={task.status}
                                                color={task.status === 'DONE' ? 'success' : 'default'}
                                                size="small"
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            {task.status !== 'DONE' && (
                                                <IconButton
                                                    aria-label="mark as done"
                                                    onClick={() => handleMarkAsDone(task._id)}
                                                >
                                                    <CheckCircleIcon color="success" />
                                                </IconButton>
                                            )}
                                            <IconButton aria-label="edit" onClick={() => setEditingTask(task)}>
                                                <EditIcon />
                                            </IconButton>
                                            <IconButton aria-label="delete" onClick={() => handleDelete(task._id)}>
                                                <DeleteIcon color="error" />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            <EditTaskDialog task={editingTask} onClose={() => setEditingTask(null)} onUpdated={handleUpdated} />
        </>
    );
}

export default TaskList;

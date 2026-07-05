import { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { updateTask } from '../api/taskApi';

function toDateInputValue(date) {
    return new Date(date).toISOString().slice(0, 10);
}

function EditTaskDialog({ task, onClose, onUpdated }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [deadline, setDeadline] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (task) {
            setTitle(task.title);
            setDescription(task.description);
            setDeadline(toDateInputValue(task.deadline));
            setError(null);
        }
    }, [task]);

    async function handleSubmit(e) {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        try {
            await updateTask(task._id, { title, description, deadline });
            onUpdated();
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Dialog open={Boolean(task)} onClose={onClose} fullWidth maxWidth="xs">
            <DialogTitle>Edit Task</DialogTitle>
            <Box component="form" onSubmit={handleSubmit}>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    <TextField
                        label="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        multiline
                    />
                    <TextField
                        label="Deadline"
                        type="date"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        required
                        InputLabelProps={{ shrink: true }}
                    />
                    {error && <Box sx={{ color: 'error.main' }}>{error}</Box>}
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancel</Button>
                    <Button type="submit" variant="contained" disabled={submitting}>
                        Update
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
}

export default EditTaskDialog;

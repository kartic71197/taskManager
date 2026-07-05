import { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { addTask } from '../api/taskApi';

function AddTaskForm({ onAdded }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [deadline, setDeadline] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    async function handleSubmit(e) {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        try {
            await addTask({ title, description, deadline });
            setTitle('');
            setDescription('');
            setDeadline('');
            onAdded();
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap', alignItems: 'flex-start' }}>
            <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required size="small" />
            <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} required size="small" />
            <TextField
                label="Deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
                size="small"
                InputLabelProps={{ shrink: true }}
            />
            <Button type="submit" variant="contained" disabled={submitting}>
                Add Task
            </Button>
            {error && <Box sx={{ color: 'error.main', width: '100%' }}>{error}</Box>}
        </Box>
    );
}

export default AddTaskForm;

import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['TODO', 'DONE'],
        default: 'TODO',
    },
    linkedFile: {
        type: Buffer,
        required: false,
    },
    createdOn: {
        type: Date,
        required: true,
        default: Date.now,
    },
    deadline: {
        type: Date,
        required: true,
    },
});

const Task = mongoose.model('Task', taskSchema);

export default Task;

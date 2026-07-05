import { Router } from 'express';
import { getTaskList, addTask, deleteTask, updateTask, updateStatus } from '../controllers/taskController.js';

const route = Router();


route.get('/', getTaskList);
route.post('/', addTask);
route.put('/:id', updateTask);
route.patch('/:id/status', updateStatus);
route.delete('/:id', deleteTask);


export default route;
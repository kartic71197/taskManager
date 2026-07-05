import { Router } from 'express';
import taskRoute from './taskRoute.js'

const route = Router();
route.use('/tasks', taskRoute);

export default route;
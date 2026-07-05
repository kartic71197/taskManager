import cors from './config/cors.js';
import express from 'express';
import database from './config/db.js';
import routes from './routes/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/api', routes);



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

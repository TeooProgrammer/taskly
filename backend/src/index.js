import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';
import { errors, HttpError } from './middlewares/common.js';
import { query } from './repositories/db.js';

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32)
    throw Error('Configure JWT_SECRET (32+ characters)');

const app = express();

app.set('trust proxy', 1);

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json({ limit: '32kb' }));

app.get('/health', async (req, res) => {
    try {
        await query('SELECT 1');
        res.json({ status: 'ok' });
    } catch {
        res.status(503).json({ status: 'unavailable' });
    }
});

app.use('/api', routes);

app.use((req, res, next) =>
    next(new HttpError(404, 'Not found'))
);

app.use((err, req, res, next) => {
    console.error(err.message);
    next(err);
});

app.use(errors);

app.listen(process.env.PORT || 3000, '0.0.0.0');
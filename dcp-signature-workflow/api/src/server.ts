
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import passport from 'passport';
import { oidcStrategy } from './auth/aad';
import bundlesRouter from './routes/bundles';
import approvalsRouter from './routes/approvals';
import authRouter from './routes/auth';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

passport.use('oidc', oidcStrategy);
app.use(passport.initialize());

app.use('/auth', authRouter);
app.use('/bundles', bundlesRouter);
app.use('/approvals', approvalsRouter);

export default app;

import dotenv from 'dotenv';
import {neon } from '@neondatabase/serverless';


dotenv.config();
const { PGUSER,PGPASSWORD,PGHOST,PGDATABASE } = process.env;

export const sql =neon(`postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require&channel_binding=require`);




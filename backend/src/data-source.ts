import 'reflect-metadata';
import 'dotenv/config';
import { DataSource } from 'typeorm';

const isProd = process.env.NODE_ENV === 'production';

export default new DataSource({
  type: 'postgres',
  port: Number(process.env.DB_PORT ?? 5432),
  host: process.env.DB_HOST ?? 'localhost',
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  entities: [isProd ? 'dist/**/*.entity.js' : 'src/**/*.entity.ts'],
  migrations: [isProd ? 'dist/migrations/*.js' : 'src/migrations/*.ts'],

  synchronize: false, // در production هرگز true نکن
  logging: ['error', 'migration'],
});

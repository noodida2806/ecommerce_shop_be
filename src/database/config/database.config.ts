import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { logger } from '../../utils/logger';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: process.env.NODE_ENV === "production" ? false : process.env.DB_SYNCH === "true",
  logging: process.env.NODE_ENV === "production" ? false : process.env.DB_LOGGING === "true",
  entities: [__dirname + '/../../entities/**/*.entity{.ts,.js}'],
  migrations: [__dirname + '/../../database/migrations/**/*{.ts,.js}'],
  subscribers: [__dirname + '/../../database/subscribers/**/*{.ts,.js}'],
});

export const connectDatabase = async (): Promise<void> => {
  try {
    await AppDataSource.initialize();
    logger.info('📊 Database connected successfully');
    logger.info(`📍 Database: ${process.env.DB_NAME}`);
    logger.info(`🌐 Host: ${process.env.DB_HOST}:${process.env.DB_PORT}`);
  } catch (error: any) {
    logger.error('❌ Database connection failed');
    logger.error(error);
    process.exit(1);
  }
};

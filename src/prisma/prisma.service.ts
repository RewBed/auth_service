import { Injectable } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class PrismaService extends PrismaClient {
    constructor() {
        const pool = new Pool({
            connectionString: 'postgresql://admin_user:super_secret_password@localhost:5432/user_db?schema=public',
        }
    );

    super({
        adapter: new PrismaPg(pool),
            log: ['error', 'warn'],
        });
    }
}
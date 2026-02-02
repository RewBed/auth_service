import { defineConfig } from 'prisma/config';

export default defineConfig({
  datasource: {
    url: 'postgresql://admin_user:super_secret_password@localhost:5432/user_db?schema=public',
  },
});

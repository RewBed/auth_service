import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AuthService {

    constructor(private readonly prisma: PrismaService) {}
    
    async login(email: string, password: string) {

        console.log('in login')

        const user = await this.prisma.user.findUnique({
            where: { email }
        });

        console.log(user)

        return true;
    }
    
    async validate(token: string) {
        return true;
    }
}
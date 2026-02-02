import { Module } from "@nestjs/common";
import { AuthController } from "./http/auth.controller";
import { AuthService } from "./auth.service";
import { AuthGrpcController } from "./grpc/auth.grpc.controller";

@Module({
    imports: [],
    controllers: [AuthController, AuthGrpcController],
    providers: [AuthService],
    exports: [AuthService]
})

export class AuthModule {}
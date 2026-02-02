import { Controller, UseInterceptors } from "@nestjs/common";
import { AuthService } from "../auth.service";
import { GrpcMethod } from "@nestjs/microservices";
import { LoginResponce } from "../dto/login-response.dto";
import { LoginDto } from "../dto/login.dto";
import { GrpcValidationInterceptor } from "src/common/interceptors/grpc-validation.interceptor";

@Controller()
export class AuthGrpcController {
    constructor(private readonly authService: AuthService) {}

    @GrpcMethod('AuthService', 'Login')
    @UseInterceptors(new GrpcValidationInterceptor(LoginDto))
    async login(dto: LoginDto): Promise<LoginResponce> {

        this.authService.login(dto.email, dto.password);
        
        return {
            accessToken: "",
            refreshToken: "",
            userId: ""
        }
    }
}
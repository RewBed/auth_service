import { IsString, MinLength, MaxLength, IsEmail } from 'class-validator';

export class CreateUserDto {
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    name: string;

    @IsEmail()
    @MinLength(6)
    @MaxLength(50)
    email: string;
}

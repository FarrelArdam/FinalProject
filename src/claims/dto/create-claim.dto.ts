import { IsNotEmpty, IsString, MaxLength,} from 'class-validator';

export class CreateClaimDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(1000)
    message: string;

    @IsString()
    @IsNotEmpty()
    userId: string;

    @IsString()
    @IsNotEmpty()
    reportId: string;
}
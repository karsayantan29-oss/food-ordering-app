import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, IsString, MinLength, IsOptional, IsEnum } from 'class-validator';

@InputType()
export class LoginInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsString()
  @MinLength(6)
  password: string;
}

@InputType()
export class RegisterInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsString()
  @MinLength(6)
  password: string;

  @Field()
  @IsString()
  name: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['ADMIN', 'MANAGER', 'MEMBER'])
  role?: string;

  @Field({ defaultValue: 'India' })
  @IsString()
  country: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  phone?: string;
}

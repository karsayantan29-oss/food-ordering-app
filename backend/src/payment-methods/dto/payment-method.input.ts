import { InputType, Field, Int } from '@nestjs/graphql';
import { IsString, IsEnum, IsOptional, IsBoolean, IsInt, Min, Max } from 'class-validator';

@InputType()
export class CreatePaymentMethodInput {
  @Field()
  @IsEnum(['CREDIT_CARD', 'DEBIT_CARD', 'UPI', 'NET_BANKING', 'CASH_ON_DELIVERY'])
  type: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  cardNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  cardHolder?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(12)
  expiryMonth?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(2024)
  expiryYear?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  upiId?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}

@InputType()
export class UpdatePaymentMethodInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  cardNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  cardHolder?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(12)
  expiryMonth?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(2024)
  expiryYear?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  upiId?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}

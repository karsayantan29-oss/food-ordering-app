import { InputType, Field, Int } from '@nestjs/graphql';
import { IsString, IsNotEmpty, IsArray, IsInt, Min, IsOptional } from 'class-validator';

@InputType()
export class OrderItemInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  menuItemId: string;

  @Field(() => Int)
  @IsInt()
  @Min(1)
  quantity: number;
}

@InputType()
export class CreateOrderInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  restaurantId: string;

  @Field(() => [OrderItemInput])
  @IsArray()
  items: OrderItemInput[];

  @Field()
  @IsString()
  @IsNotEmpty()
  deliveryAddress: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  notes?: string;
}

@InputType()
export class CancelOrderInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  orderId: string;
}

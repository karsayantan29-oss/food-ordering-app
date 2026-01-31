import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class PaymentMethod {
  @Field()
  id: string;

  @Field()
  userId: string;

  @Field()
  type: string;

  @Field({ nullable: true })
  cardNumber?: string;

  @Field({ nullable: true })
  cardHolder?: string;

  @Field(() => Int, { nullable: true })
  expiryMonth?: number;

  @Field(() => Int, { nullable: true })
  expiryYear?: number;

  @Field({ nullable: true })
  upiId?: string;

  @Field()
  isDefault: boolean;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

import { ObjectType, Field, Float } from '@nestjs/graphql';
import { Restaurant } from '../../restaurants/entities/restaurant.entity';

@ObjectType()
export class MenuItem {
  @Field()
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Float)
  price: number;

  @Field()
  category: string;

  @Field({ nullable: true })
  imageUrl?: string;

  @Field()
  isVegetarian: boolean;

  @Field()
  isAvailable: boolean;

  @Field()
  restaurantId: string;

  @Field(() => Restaurant, { nullable: true })
  restaurant?: Restaurant;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

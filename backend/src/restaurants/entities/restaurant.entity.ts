import { ObjectType, Field, Float } from '@nestjs/graphql';
import { MenuItem } from '../../menu-items/entities/menu-item.entity';

@ObjectType()
export class Restaurant {
  @Field()
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field()
  address: string;

  @Field()
  city: string;

  @Field()
  state: string;

  @Field()
  country: string;

  @Field()
  pincode: string;

  @Field()
  phone: string;

  @Field({ nullable: true })
  imageUrl?: string;

  @Field(() => Float)
  rating: number;

  @Field()
  isActive: boolean;

  @Field(() => [MenuItem], { nullable: true })
  menuItems?: MenuItem[];

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

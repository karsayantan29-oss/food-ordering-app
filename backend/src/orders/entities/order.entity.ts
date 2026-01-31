import { MenuItem } from '../../menu-items/entities/menu-item.entity';
import { ObjectType, Field, Float } from '@nestjs/graphql';
import { User } from '../../users/entities/user.entity';
import { Restaurant } from '../../restaurants/entities/restaurant.entity';

@ObjectType()
export class OrderItem {
  @Field()
  id: string;

  @Field()
  orderId: string;

  @Field()
  menuItemId: string;

  @Field()
  quantity: number;

  @Field(() => Float)
  price: number;

 @Field(() => MenuItem, { nullable: true })
menuItem?: MenuItem;

}

@ObjectType()
export class Order {
  @Field()
  id: string;

  @Field()
  orderNumber: string;

  @Field()
  userId: string;

  @Field()
  restaurantId: string;

  @Field()
  status: string;

  @Field(() => Float)
  totalAmount: number;

  @Field()
  deliveryAddress: string;

  @Field({ nullable: true })
  notes?: string;

  @Field(() => [OrderItem])
  orderItems: OrderItem[];

  @Field(() => Restaurant, { nullable: true })
  restaurant?: Restaurant;

  @Field(() => User, { nullable: true })
  user?: User;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

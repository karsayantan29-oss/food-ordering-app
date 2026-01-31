import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order } from './entities/order.entity';
import { CreateOrderInput, CancelOrderInput } from './dto/order.input';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Resolver(() => Order)
@UseGuards(GqlAuthGuard, RolesGuard)
export class OrdersResolver {
  constructor(private ordersService: OrdersService) {}

  @Mutation(() => Order)
  @Roles('ADMIN', 'MANAGER')
  async createOrder(
    @CurrentUser() user: any,
    @Args('input') input: CreateOrderInput,
  ): Promise<Order> {
    return this.ordersService.create(user.userId, user.role, input);
  }

  @Query(() => [Order])
  async orders(@CurrentUser() user: any): Promise<Order[]> {
    return this.ordersService.findAll(user.userId, user.role);
  }

  @Query(() => Order)
  async order(
    @CurrentUser() user: any,
    @Args('id') id: string,
  ): Promise<Order> {
    return this.ordersService.findOne(id, user.userId, user.role);
  }

  @Mutation(() => Order)
  @Roles('ADMIN', 'MANAGER')
  async cancelOrder(
    @CurrentUser() user: any,
    @Args('input') input: CancelOrderInput,
  ): Promise<Order> {
    return this.ordersService.cancel(user.userId, user.role, input);
  }
}

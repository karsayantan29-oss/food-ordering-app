import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PaymentMethodsService } from './payment-methods.service';
import { PaymentMethod } from './entities/payment-method.entity';
import { CreatePaymentMethodInput, UpdatePaymentMethodInput } from './dto/payment-method.input';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Resolver(() => PaymentMethod)
@UseGuards(GqlAuthGuard, RolesGuard)
export class PaymentMethodsResolver {
  constructor(private paymentMethodsService: PaymentMethodsService) {}

  @Mutation(() => PaymentMethod)
  @Roles('ADMIN')
  async createPaymentMethod(
    @CurrentUser() user: any,
    @Args('input') input: CreatePaymentMethodInput,
  ): Promise<PaymentMethod> {
    return this.paymentMethodsService.create(user.userId, user.role, input);
  }

  @Mutation(() => PaymentMethod)
  @Roles('ADMIN')
  async updatePaymentMethod(
    @CurrentUser() user: any,
    @Args('id') id: string,
    @Args('input') input: UpdatePaymentMethodInput,
  ): Promise<PaymentMethod> {
    return this.paymentMethodsService.update(id, user.userId, user.role, input);
  }

  @Mutation(() => PaymentMethod)
  @Roles('ADMIN')
  async deletePaymentMethod(
    @CurrentUser() user: any,
    @Args('id') id: string,
  ): Promise<PaymentMethod> {
    return this.paymentMethodsService.delete(id, user.userId, user.role);
  }

  @Query(() => [PaymentMethod])
  @Roles('ADMIN')
  async paymentMethods(@CurrentUser() user: any): Promise<PaymentMethod[]> {
    return this.paymentMethodsService.findAll(user.userId, user.role);
  }

  @Query(() => PaymentMethod)
  @Roles('ADMIN')
  async paymentMethod(
    @CurrentUser() user: any,
    @Args('id') id: string,
  ): Promise<PaymentMethod> {
    return this.paymentMethodsService.findOne(id, user.userId, user.role);
  }
}

import { Resolver, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { MenuItemsService } from './menu-items.service';
import { MenuItem } from './entities/menu-item.entity';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';

@Resolver(() => MenuItem)
@UseGuards(GqlAuthGuard)
export class MenuItemsResolver {
  constructor(private menuItemsService: MenuItemsService) {}

  @Query(() => [MenuItem])
  async menuItems(
    @Args('restaurantId', { nullable: true }) restaurantId?: string,
    @Args('category', { nullable: true }) category?: string,
  ): Promise<MenuItem[]> {
    return this.menuItemsService.findAll(restaurantId, category);
  }

  @Query(() => MenuItem)
  async menuItem(@Args('id') id: string): Promise<MenuItem> {
    return this.menuItemsService.findOne(id);
  }
}

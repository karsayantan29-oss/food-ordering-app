import { Resolver, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { Restaurant } from './entities/restaurant.entity';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';

@Resolver(() => Restaurant)
@UseGuards(GqlAuthGuard)
export class RestaurantsResolver {
  constructor(private restaurantsService: RestaurantsService) {}

  @Query(() => [Restaurant])
  async restaurants(
    @Args('city', { nullable: true }) city?: string,
  ): Promise<Restaurant[]> {
    return this.restaurantsService.findAll(city);
  }

  @Query(() => Restaurant)
  async restaurant(@Args('id') id: string): Promise<Restaurant> {
    return this.restaurantsService.findOne(id);
  }

  @Query(() => [Restaurant])
  async searchRestaurants(@Args('query') query: string): Promise<Restaurant[]> {
    return this.restaurantsService.search(query);
  }
}

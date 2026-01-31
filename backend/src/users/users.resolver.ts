import { Resolver, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Resolver(() => User)
@UseGuards(GqlAuthGuard, RolesGuard)
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query(() => User)
  async me(@CurrentUser() user: any): Promise<User> {
    return this.usersService.findOne(user.userId);
  }

  @Query(() => [User])
  @Roles('ADMIN')
  async users(): Promise<User[]> {
    return this.usersService.findAll();
  }

  @Query(() => User)
  @Roles('ADMIN', 'MANAGER')
  async user(@Args('id') id: string): Promise<User> {
    return this.usersService.findOne(id);
  }
}

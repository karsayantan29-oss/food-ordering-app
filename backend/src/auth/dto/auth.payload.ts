import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType('AuthUser')
export class AuthUser {
  @Field()
  id: string;

  @Field()
  email: string;

  @Field()
  name: string;

  @Field()
  role: string;

  @Field()
  country: string;

  @Field({ nullable: true })
  phone?: string;
}

@ObjectType()
export class AuthPayload {
  @Field()
  token: string;

  @Field(() => AuthUser)
  user: AuthUser;
}

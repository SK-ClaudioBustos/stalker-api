import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Message {
  @Field(() => String)
  from: string;

  @Field(() => String)
  message: string;
}

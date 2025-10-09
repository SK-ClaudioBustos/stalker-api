import { Field, ObjectType } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@ObjectType()
export class Message {
  @Field(() => String)
  from: string;

  @Field(() => String)
  message: string;

  @IsString()
  @Field(() => String)
  to: string;

  @IsString()
  @Field(() => String)
  dateTime: String;
}

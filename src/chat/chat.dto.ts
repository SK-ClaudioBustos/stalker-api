import { Field, ObjectType } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@ObjectType()
export class MessageDataOutput {
  @Field(() => String)
  from: string;

  @Field(() => String)
  message: string;

  @IsString()
  @Field(() => String)
  to: string;

  @IsString()
  @Field(() => String)
  dateTime: string;

  @IsString()
  @Field(() => String)
  id: string;
}

@ObjectType()
export class CreateMessageOutput {
  @IsString()
  @Field(() => String)
  id: string;
}

@ObjectType()
export class ActiveUsersOutput {
  @IsString()
  @Field(() => String)
  id: string;

  @IsString()
  @Field(() => String)
  userName: string;
}

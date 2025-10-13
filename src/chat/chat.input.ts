import { Field, InputType } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@InputType()
export class CreateMessageInput {
  @IsString()
  @Field(() => String)
  from: string;

  @IsString()
  @Field(() => String)
  to: string;

  @IsString()
  @Field(() => String)
  message: string;

  @IsString()
  @Field(() => String)
  dateTime: string;
}

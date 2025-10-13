import { Args, Mutation, Resolver, Subscription } from '@nestjs/graphql';
import { PubsubService } from 'src/common/pubsub/pubusb.service';
import {
  ActiveUsersOutput,
  CreateMessageOutput,
  MessageDataOutput,
} from './chat.dto';
import { CreateMessageInput } from './chat.input';
import { ChatService } from './chat.service';

@Resolver('Chat')
export class ChatResolver {
  constructor(
    private readonly pubsub: PubsubService,
    private readonly chatService: ChatService,
  ) {}

  @Mutation(() => Boolean)
  newUserConnected(@Args('userName', { type: () => String }) userName: string) {
    return this.chatService.addActiveUser(userName);
  }

  @Mutation(() => CreateMessageOutput)
  async sendMessage(
    @Args('args', { type: () => CreateMessageInput }) args: CreateMessageInput,
  ): Promise<CreateMessageOutput | undefined> {
    return await this.chatService.sendMessage(args);
  }

  @Subscription(() => MessageDataOutput, {
    resolve: (payload) => payload.publishMessage,
  })
  publishMessage(@Args('to', { type: () => String }) to: string) {
    return this.pubsub.asyncIterableIterator(`publishMessage_${to}`);
  }

  @Subscription(() => [ActiveUsersOutput], {
    name: 'activeUsersUpdated',
    resolve: (value) => value.activeUsersUpdated,
  })
  activeUsersUpdated() {
    return this.pubsub.asyncIterableIterator('activeUsersUpdated');
  }
}

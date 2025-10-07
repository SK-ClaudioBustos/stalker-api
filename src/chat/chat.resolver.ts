import { Args, Mutation, Resolver, Subscription } from '@nestjs/graphql';
import { PubsubService } from 'src/common/pubsub/pubusb.service';
import { Message } from './chat.dto';
import { ChatService } from './chat.service';
import { CreateMessage } from './chat.input';

@Resolver('Chat')
export class ChatResolver {
  constructor(
    private readonly pubsub: PubsubService,
    private readonly chatService: ChatService,
  ) {}

  @Mutation(() => Boolean)
  async sendMessage(
    @Args('args', { type: () => CreateMessage }) args: CreateMessage,
  ): Promise<boolean> {
    return await this.chatService.sendMessage(args);
  }

  @Subscription(() => Message, {
    resolve: (payload) => payload.publishMessage,
  })
  publishMessage(@Args('to') to: string) {
    return this.pubsub.asyncIterableIterator(`publishMessage_${to}`);
  }
}

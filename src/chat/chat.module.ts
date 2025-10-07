import { Module } from '@nestjs/common';
import { PubsubModule } from 'src/common/pubsub/pubsub.module';
import { ChatResolver } from './chat.resolver';
import { ChatService } from './chat.service';

@Module({
  imports: [PubsubModule],
  providers: [ChatResolver, ChatService],
})
export class ChatModule {}

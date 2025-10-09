import { Injectable, Logger } from '@nestjs/common';
import { PubsubService } from 'src/common/pubsub/pubusb.service';
import { CreateMessage } from './chat.input';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name, {
    timestamp: true,
  });
  constructor(private readonly pubsub: PubsubService) {}

  async sendMessage(args: CreateMessage) {
    try {
      const { from, message, to, dateTime } = args;
      const channel = `publishMessage_${to}`;
      await this.pubsub.publish(channel, {
        publishMessage: {
          from,
          message,
          dateTime,
          to
        },
      });
      return true;
    } catch (error) {
      this.logger.error(error);
      return false;
    }
  }
}

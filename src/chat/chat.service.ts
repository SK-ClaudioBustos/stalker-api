import { Injectable, Logger } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import { PubsubService } from 'src/common/pubsub/pubusb.service';
import {
  ActiveUsersOutput,
  CreateMessageOutput,
  MessageDataOutput,
} from './chat.dto';
import { CreateMessageInput } from './chat.input';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name, {
    timestamp: true,
  });
  private readonly activeUsers = new Map<string, { userName: string }>();
  constructor(private readonly pubsub: PubsubService) {}

  async sendMessage(
    args: CreateMessageInput,
  ): Promise<CreateMessageOutput | undefined> {
    try {
      const { from, message, to, dateTime } = args;
      const channel = `publishMessage_${to}`;
      const messageId = new ObjectId();
      const id = messageId.toString();
      const messageData: MessageDataOutput = {
        from,
        message,
        dateTime,
        to,
        id,
      };
      await this.pubsub.publish(channel, {
        publishMessage: messageData,
      });
      return { id };
    } catch (error) {
      this.logger.error(error);
    }
  }

  notifyActiveUsersUpdated() {
    try {
      const usuariosActivos: ActiveUsersOutput[] = Array.from(
        this.activeUsers,
        ([id, data]) => ({
          id: id,
          userName: data.userName,
        }),
      );
      this.pubsub.publish('activeUsersUpdated', {
        activeUsersUpdated: usuariosActivos,
      });
    } catch (error) {
      this.logger.error(error);
    }
  }

  addActiveUser(userName: string) {
    try {
      const id = new ObjectId().toString();
      this.activeUsers.set(id, { userName });
      this.notifyActiveUsersUpdated();
      return true;
    } catch (error) {
      this.logger.error(error);
      return false;
    }
  }

  private removeActiveUser(userId: string) {
    if (this.activeUsers.delete(userId)) {
      this.notifyActiveUsersUpdated();
    }
  }
}

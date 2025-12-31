import { Logger } from '@nestjs/common';
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
} from '@nestjs/websockets';
import { ConnectedSocket, MessageBody } from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { InjectModel } from '@nestjs/mongoose';
import { Chatting } from './models/chattings.model';
import { Socket as SocketModel } from './models/sockets.model';
import { Model } from 'mongoose';

@WebSocketGateway({ namespace: 'chattings' })
export class ChatsGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  private logger = new Logger('Chats');

  constructor(
    @InjectModel(Chatting.name) private readonly chattingModel: Model<Chatting>,
    @InjectModel(Socket.name) private readonly soketModel: Model<SocketModel>,
  ) {
    this.logger.log('constructor');
  }

  afterInit() {
    this.logger.log('Initialized');
  }

  handleConnection(@ConnectedSocket() socket: Socket) {
    this.logger.log(`Client connected: ${socket.id} ${socket.nsp.name}`);
  }

  async handleDisconnect(@ConnectedSocket() socket: Socket) {
    const user = await this.soketModel.findOne({ id: socket.id });
    if (user) {
      socket.broadcast.emit('user_disconnected', user.username);
      await user.deleteOne();
    }
    this.logger.log(`Client disconnected: ${socket.id} ${socket.nsp.name}`);
  }

  @SubscribeMessage('new_user')
  async handleNewUser(
    @MessageBody() username: string,
    @ConnectedSocket() socket: Socket,
  ) {
    const exist = await this.soketModel.exists({ username: username });
    if (exist) {
      username = `${username}_${Math.floor(Math.random() * 100)}`;
      await this.soketModel.create({ id: socket.id, username: username });
    } else {
      await this.soketModel.create({ id: socket.id, username: username });
    }
    // username db에 적재
    socket.broadcast.emit('user_connected', username);
    return username;
  }

  @SubscribeMessage('submit_chat')
  async handleSubmitChat(
    @MessageBody() chat: string,
    @ConnectedSocket() socket: Socket,
  ) {
    const socketObj = await this.soketModel.findOne({ id: socket.id });
    if (!socketObj) {
      this.logger.error(`Socket not found for id: ${socket.id}`);
      return;
    }

    await this.chattingModel.create({ user: socketObj, chat: chat });

    // username db에 적재
    socket.broadcast.emit('new_chat', {
      chat,
      username: socketObj.username,
    });
  }
}

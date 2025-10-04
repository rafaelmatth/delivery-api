import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    // Opcional: O NestJS chama este método quando o módulo é inicializado.
    // É um bom lugar para se conectar ao banco de dados.
    await this.$connect();
  }

  // Opcional: O NestJS pode chamar isso no desligamento para fechar a conexão.
  // async onModuleDestroy() {
  //   await this.$disconnect();
  // }
}
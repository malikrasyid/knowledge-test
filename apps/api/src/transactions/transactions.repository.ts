import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TransactionsRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  create(data: any) {
    return this.prisma.transaction.create({
      data,
    });
  }

  findMany(where?: any) {
    return this.prisma.transaction.findMany({
      where,
      orderBy: {
        transactionDate: 'desc',
      },
    });
  }

  findById(id: string) {
    return this.prisma.transaction.findUnique({
      where: { id },
    });
  }

  update(id: string, data: any) {
    return this.prisma.transaction.update({
      where: { id },
      data,
    });
  }

  delete(id: string) {
    return this.prisma.transaction.delete({
      where: { id },
    });
  }
}
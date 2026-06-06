import { Injectable } from '@nestjs/common';

import { PRODUCT_PRICE } from '../common/constants/product-price';
import { generateTransactionCode } from '../common/utils/generate-transaction-code';
import { NotFoundException } from '@nestjs/common';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { QueryTransactionsDto } from './dto/query-transactions.dto';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { TransactionsRepository } from './transactions.repository';

@Injectable()
export class TransactionsService {
  constructor(
    private readonly repository: TransactionsRepository,
  ) {}

  async create(
    dto: CreateTransactionDto,
  ) {
    const unitPrice =
      PRODUCT_PRICE[dto.productType];

    const totalPrice =
      unitPrice * dto.quantity;

    return this.repository.create({
      code: generateTransactionCode(),

      transactionDate: new Date(
        dto.transactionDate,
      ),

      productType: dto.productType,

      quantity: dto.quantity,

      paymentType: dto.paymentType,

      unitPrice,
      totalPrice,
    });
  }

  async findAll(
    query: QueryTransactionsDto,
    ) {
    const where: any = {};

    if (query.from || query.to) {
        where.transactionDate = {};
    }

    if (query.from) {
        where.transactionDate.gte = new Date(
        query.from,
        );
    }

    if (query.to) {
        const endDate = new Date(query.to);

        endDate.setHours(
        23,
        59,
        59,
        999,
        );

        where.transactionDate.lte =
        endDate;
    }

    return this.repository.findMany(where);
  }

  async findOne(id: string) {
    const transaction =
      await this.repository.findById(id);

    if (!transaction) {
      throw new NotFoundException(
        'Transaction not found',
      );
    }

    return transaction;
  }

  async update(
    id: string,
    dto: UpdateTransactionDto,
  ) {
    const existing =
      await this.findOne(id);

    const productType =
      dto.productType ??
      existing.productType;

    const quantity =
      dto.quantity ??
      existing.quantity;

    const unitPrice =
      PRODUCT_PRICE[productType];

    const totalPrice =
      unitPrice * quantity;

    return this.repository.update(id, {
      transactionDate:
        dto.transactionDate
          ? new Date(dto.transactionDate)
          : existing.transactionDate,

      productType,

      quantity,

      paymentType:
        dto.paymentType ??
        existing.paymentType,

      unitPrice,
      totalPrice,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.repository.delete(id);
  }
}
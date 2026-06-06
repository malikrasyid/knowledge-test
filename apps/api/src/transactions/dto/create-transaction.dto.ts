import {
  IsEnum,
  IsInt,
  IsDateString,
  Min,
} from 'class-validator';

export enum ProductType {
  OLI = 'OLI',
  TAMBAL_BAN = 'TAMBAL_BAN',
  ASURANSI = 'ASURANSI',
}

export enum PaymentType {
  GOPAY = 'GOPAY',
  EMONEY = 'EMONEY',
  SHOPEE = 'SHOPEE',
  CASH = 'CASH',
}

export class CreateTransactionDto {
  @IsDateString()
  transactionDate!: string;

  @IsEnum(ProductType)
  productType!: ProductType;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsEnum(PaymentType)
  paymentType!: PaymentType;
}
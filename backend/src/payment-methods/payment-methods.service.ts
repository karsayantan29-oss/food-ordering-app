import { PaymentMethodType } from '@prisma/client';
import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentMethodInput, UpdatePaymentMethodInput } from './dto/payment-method.input';

@Injectable()
export class PaymentMethodsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, userRole: string, input: CreatePaymentMethodInput) {
    // Role check: Only ADMIN can add/modify payment methods
    if (userRole !== 'ADMIN') {
      throw new ForbiddenException('Only Admin can add payment methods');
    }

    // If setting as default, unset other defaults
    if (input.isDefault) {
      await this.prisma.paymentMethod.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    return this.prisma.paymentMethod.create({
      data: {
        userId,
        type: input.type as PaymentMethodType,
        cardNumber: input.cardNumber,
        cardHolder: input.cardHolder,
        expiryMonth: input.expiryMonth,
        expiryYear: input.expiryYear,
        upiId: input.upiId,
        isDefault: input.isDefault || false,
      },
    });
  }

  async update(id: string, userId: string, userRole: string, input: UpdatePaymentMethodInput) {
    // Role check: Only ADMIN can add/modify payment methods
    if (userRole !== 'ADMIN') {
      throw new ForbiddenException('Only Admin can modify payment methods');
    }

    const paymentMethod = await this.prisma.paymentMethod.findUnique({
      where: { id },
    });

    if (!paymentMethod) {
      throw new NotFoundException('Payment method not found');
    }

    if (paymentMethod.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    // If setting as default, unset other defaults
    if (input.isDefault) {
      await this.prisma.paymentMethod.updateMany({
        where: { userId, isDefault: true, id: { not: id } },
        data: { isDefault: false },
      });
    }

    return this.prisma.paymentMethod.update({
      where: { id },
      data: input,
    });
  }

  async delete(id: string, userId: string, userRole: string) {
    // Role check: Only ADMIN can add/modify payment methods
    if (userRole !== 'ADMIN') {
      throw new ForbiddenException('Only Admin can delete payment methods');
    }

    const paymentMethod = await this.prisma.paymentMethod.findUnique({
      where: { id },
    });

    if (!paymentMethod) {
      throw new NotFoundException('Payment method not found');
    }

    if (paymentMethod.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    return this.prisma.paymentMethod.delete({
      where: { id },
    });
  }

  async findAll(userId: string, userRole: string) {
    // ADMIN can see all payment methods, others see only their own
    if (userRole === 'ADMIN') {
      return this.prisma.paymentMethod.findMany({
        where: { userId },
        orderBy: { isDefault: 'desc' },
      });
    }

    // MANAGER and MEMBER cannot view payment methods
    throw new ForbiddenException('Access denied');
  }

  async findOne(id: string, userId: string, userRole: string) {
    // Role check: Only ADMIN can view payment methods
    if (userRole !== 'ADMIN') {
      throw new ForbiddenException('Only Admin can view payment methods');
    }

    const paymentMethod = await this.prisma.paymentMethod.findUnique({
      where: { id },
    });

    if (!paymentMethod) {
      throw new NotFoundException('Payment method not found');
    }

    if (paymentMethod.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    return paymentMethod;
  }
}

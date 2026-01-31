import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderInput, CancelOrderInput } from './dto/order.input';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, userRole: string, input: CreateOrderInput) {
    // Role check: Only ADMIN and MANAGER can create orders
    if (!['ADMIN', 'MANAGER'].includes(userRole)) {
      throw new ForbiddenException('Only Admin and Manager can create orders');
    }

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // Calculate total amount
    let totalAmount = 0;
    const orderItemsData = [];

    for (const item of input.items) {
      const menuItem = await this.prisma.menuItem.findUnique({
        where: { id: item.menuItemId },
      });

      if (!menuItem || !menuItem.isAvailable) {
        throw new NotFoundException(`Menu item ${item.menuItemId} not available`);
      }

      const itemTotal = menuItem.price * item.quantity;
      totalAmount += itemTotal;

      orderItemsData.push({
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        price: menuItem.price,
      });
    }

    // Create order with items
    const order = await this.prisma.order.create({
      data: {
        orderNumber,
        userId,
        restaurantId: input.restaurantId,
        status: 'PENDING',
        totalAmount,
        deliveryAddress: input.deliveryAddress,
        notes: input.notes,
        orderItems: {
          create: orderItemsData,
        },
      },
      include: {
        orderItems: {
          include: {
            menuItem: true,
          },
        },
        restaurant: true,
        user: true,
      },
    });

    return order;
  }

  async findAll(userId: string, userRole: string) {
    // ADMIN can see all orders, others see only their own
    if (userRole === 'ADMIN') {
      return this.prisma.order.findMany({
        include: {
          orderItems: {
            include: {
              menuItem: true,
            },
          },
          restaurant: true,
          user: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      });
    }

    return this.prisma.order.findMany({
      where: { userId },
      include: {
        orderItems: {
          include: {
            menuItem: true,
          },
        },
        restaurant: true,
        user: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string, userId: string, userRole: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        orderItems: {
          include: {
            menuItem: true,
          },
        },
        restaurant: true,
        user: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    // Check if user has access to this order
    if (userRole !== 'ADMIN' && order.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    return order;
  }

  async cancel(userId: string, userRole: string, input: CancelOrderInput) {
    // Role check: Only ADMIN and MANAGER can cancel orders
    if (!['ADMIN', 'MANAGER'].includes(userRole)) {
      throw new ForbiddenException('Only Admin and Manager can cancel orders');
    }

    const order = await this.prisma.order.findUnique({
      where: { id: input.orderId },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    // Check if user has access to this order
    if (userRole !== 'ADMIN' && order.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    // Check if order can be cancelled
    if (['DELIVERED', 'CANCELLED'].includes(order.status)) {
      throw new ForbiddenException(`Order cannot be cancelled (status: ${order.status})`);
    }

    // Update order status
    return this.prisma.order.update({
      where: { id: input.orderId },
      data: { status: 'CANCELLED' },
      include: {
        orderItems: {
          include: {
            menuItem: true,
          },
        },
        restaurant: true,
        user: true,
      },
    });
  }
}

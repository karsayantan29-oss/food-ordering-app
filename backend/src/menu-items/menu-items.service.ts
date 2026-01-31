import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MenuItemsService {
  constructor(private prisma: PrismaService) {}

  async findAll(restaurantId?: string, category?: string) {
    return this.prisma.menuItem.findMany({
      where: {
        isAvailable: true,
        ...(restaurantId && { restaurantId }),
        ...(category && { category }),
      },
      include: {
        restaurant: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.menuItem.findUnique({
      where: { id },
      include: {
        restaurant: true,
      },
    });
  }

  async findByRestaurant(restaurantId: string) {
    return this.prisma.menuItem.findMany({
      where: {
        restaurantId,
        isAvailable: true,
      },
    });
  }
}

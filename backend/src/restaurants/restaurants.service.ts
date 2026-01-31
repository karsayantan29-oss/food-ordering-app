import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RestaurantsService {
  constructor(private prisma: PrismaService) {}

  async findAll(city?: string) {
    return this.prisma.restaurant.findMany({
      where: {
        country: 'India',
        isActive: true,
        ...(city && { city }),
      },
      orderBy: {
        rating: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.restaurant.findUnique({
      where: { id },
      include: {
        menuItems: {
          where: { isAvailable: true },
        },
      },
    });
  }

  async search(query: string) {
    return this.prisma.restaurant.findMany({
      where: {
        country: 'India',
        isActive: true,
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
          { city: { contains: query, mode: 'insensitive' } },
        ],
      },
    });
  }
}

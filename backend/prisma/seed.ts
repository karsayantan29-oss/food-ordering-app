import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Hash password for demo users
  const hashedPassword = await bcrypt.hash('Password123!', 10);

  // Create Users
  const admin = await prisma.user.upsert({
    where: { email: 'admin@foodorder.com' },
    update: {},
    create: {
      email: 'admin@foodorder.com',
      password: hashedPassword,
      name: 'Admin User',
      role: Role.ADMIN,
      country: 'India',
      phone: '+91-9876543210',
    },
  });

  const manager = await prisma.user.upsert({
    where: { email: 'manager@foodorder.com' },
    update: {},
    create: {
      email: 'manager@foodorder.com',
      password: hashedPassword,
      name: 'Manager User',
      role: Role.MANAGER,
      country: 'India',
      phone: '+91-9876543211',
    },
  });

  const member = await prisma.user.upsert({
    where: { email: 'member@foodorder.com' },
    update: {},
    create: {
      email: 'member@foodorder.com',
      password: hashedPassword,
      name: 'Member User',
      role: Role.MEMBER,
      country: 'India',
      phone: '+91-9876543212',
    },
  });

  console.log('✅ Users created:', { admin, manager, member });

  // Create Restaurants
  const restaurant1 = await prisma.restaurant.create({
    data: {
      name: 'Spice Garden Indian Cuisine',
      description: 'Authentic Indian flavors with a modern twist',
      address: '123 MG Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      pincode: '400001',
      phone: '+91-22-12345678',
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe',
      rating: 4.5,
      isActive: true,
    },
  });

  const restaurant2 = await prisma.restaurant.create({
    data: {
      name: 'South Indian Delights',
      description: 'Traditional South Indian breakfast and meals',
      address: '456 Brigade Road',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      pincode: '560001',
      phone: '+91-80-87654321',
      imageUrl: 'https://images.unsplash.com/photo-1567337710282-00832b415979',
      rating: 4.7,
      isActive: true,
    },
  });

  const restaurant3 = await prisma.restaurant.create({
    data: {
      name: 'Punjab Dhaba',
      description: 'Authentic Punjabi cuisine and tandoori specialties',
      address: '789 Connaught Place',
      city: 'Delhi',
      state: 'Delhi',
      country: 'India',
      pincode: '110001',
      phone: '+91-11-98765432',
      imageUrl: 'https://images.unsplash.com/photo-1517244683847-7456b63c5969',
      rating: 4.3,
      isActive: true,
    },
  });

  console.log('✅ Restaurants created');

  // Create Menu Items for Restaurant 1 (Spice Garden)
  const menuItems1 = await prisma.menuItem.createMany({
    data: [
      {
        name: 'Butter Chicken',
        description: 'Creamy tomato-based curry with tender chicken',
        price: 350,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398',
        isVegetarian: false,
        isAvailable: true,
        restaurantId: restaurant1.id,
      },
      {
        name: 'Paneer Tikka Masala',
        description: 'Grilled cottage cheese in rich masala gravy',
        price: 280,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant1.id,
      },
      {
        name: 'Garlic Naan',
        description: 'Soft leavened bread topped with garlic and butter',
        price: 60,
        category: 'Breads',
        imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant1.id,
      },
      {
        name: 'Biryani Rice',
        description: 'Fragrant basmati rice cooked with aromatic spices',
        price: 320,
        category: 'Rice',
        imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant1.id,
      },
      {
        name: 'Mango Lassi',
        description: 'Refreshing yogurt drink with mango pulp',
        price: 80,
        category: 'Beverages',
        imageUrl: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant1.id,
      },
    ],
  });

  // Create Menu Items for Restaurant 2 (South Indian Delights)
  const menuItems2 = await prisma.menuItem.createMany({
    data: [
      {
        name: 'Masala Dosa',
        description: 'Crispy rice crepe filled with spiced potato',
        price: 120,
        category: 'Breakfast',
        imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant2.id,
      },
      {
        name: 'Idli Sambar',
        description: 'Steamed rice cakes served with lentil curry',
        price: 80,
        category: 'Breakfast',
        imageUrl: 'https://images.unsplash.com/photo-1630383249896-424e482df921',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant2.id,
      },
      {
        name: 'Uttapam',
        description: 'Thick pancake topped with vegetables',
        price: 100,
        category: 'Breakfast',
        imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant2.id,
      },
      {
        name: 'Filter Coffee',
        description: 'Traditional South Indian filter coffee',
        price: 50,
        category: 'Beverages',
        imageUrl: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant2.id,
      },
      {
        name: 'Curd Rice',
        description: 'Comfort food - rice mixed with yogurt and spices',
        price: 90,
        category: 'Rice',
        imageUrl: 'https://images.unsplash.com/photo-1645696329216-e09728b27bef',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant2.id,
      },
    ],
  });

  // Create Menu Items for Restaurant 3 (Punjab Dhaba)
  const menuItems3 = await prisma.menuItem.createMany({
    data: [
      {
        name: 'Tandoori Chicken',
        description: 'Marinated chicken cooked in clay oven',
        price: 400,
        category: 'Tandoori',
        imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0',
        isVegetarian: false,
        isAvailable: true,
        restaurantId: restaurant3.id,
      },
      {
        name: 'Dal Makhani',
        description: 'Creamy black lentils cooked overnight',
        price: 220,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant3.id,
      },
      {
        name: 'Chole Bhature',
        description: 'Spicy chickpea curry with fried bread',
        price: 150,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1626074353765-517a681e40be',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant3.id,
      },
      {
        name: 'Paneer Butter Masala',
        description: 'Cottage cheese in rich tomato cream sauce',
        price: 280,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant3.id,
      },
      {
        name: 'Lassi',
        description: 'Traditional Punjabi yogurt drink',
        price: 70,
        category: 'Beverages',
        imageUrl: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4',
        isVegetarian: true,
        isAvailable: true,
        restaurantId: restaurant3.id,
      },
    ],
  });

  console.log('✅ Menu items created');

  console.log('🎉 Seeding completed successfully!');
  console.log('\n📝 Demo Login Credentials:');
  console.log('Admin: admin@foodorder.com / Password123!');
  console.log('Manager: manager@foodorder.com / Password123!');
  console.log('Member: member@foodorder.com / Password123!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const LUCKNOW_LAT = 26.8467;
const LUCKNOW_LNG = 80.9462;

function randomCoordinate(base: number, offset: number = 0.05) {
  return base + (Math.random() - 0.5) * offset;
}

async function main() {
  console.log('Clearing old data...');
  await prisma.review.deleteMany();
  await prisma.reservation.deleteMany();
  await prisma.pharmacyResponse.deleteMany();
  await prisma.medicineRequest.deleteMany();
  await prisma.chatMessage.deleteMany();
  await prisma.chatThread.deleteMany();
  await prisma.outOfStockMemory.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.pharmacy.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.user.deleteMany();

  console.log('Seeding Users and Customers...');
  
  // Seed Admin
  await prisma.user.create({
    data: {
      email: 'admin@medconnect.com',
      password: 'password123',
      name: 'System Admin',
      role: 'ADMIN',
    },
  });

  // Seed Customers
  const customerNames = ['Rahul Sharma', 'Priya Singh', 'Amit Kumar', 'Sneha Verma', 'Test Customer'];
  const customers = [];
  for (let i = 0; i < customerNames.length; i++) {
    const user = await prisma.user.create({
      data: {
        email: `customer${i + 1}@example.com`,
        password: 'password123',
        name: customerNames[i],
        role: 'CUSTOMER',
        customer: {
          create: {
            reliability: 90 + Math.floor(Math.random() * 10),
            phone: `+9198765432${i}1`,
          }
        }
      },
      include: { customer: true }
    });
    customers.push(user);
  }

  // Ensure "test@customer.com" exists for easy login
  const testCustomer = await prisma.user.create({
    data: {
      email: 'test@customer.com',
      password: 'password',
      name: 'Demo Customer',
      role: 'CUSTOMER',
      customer: {
        create: {
          reliability: 98,
          phone: '+919876543210',
        }
      }
    },
    include: { customer: true }
  });
  customers.push(testCustomer);

  console.log('Seeding Pharmacies...');
  
  const pharmacyNames = [
    'Apollo Pharmacy', 'MedPlus', 'Wellness Forever', 'Sanjeevani Medical',
    'Care Pharmacy', 'HealthFirst', 'City Medico', 'Lifeline Drugs',
    'Pioneer Medicos', 'National Pharmacy', 'Sunrise Medicals',
    'Relief Pharmacy', 'Good Health Pharmacy', 'A1 Medicos',
    'CureAll Pharmacy', 'Trust Medicos', 'Prime Health',
    'Metro Pharmacy', 'Green Cross Medicals', 'Test Pharmacy'
  ];

  const pharmacies = [];
  for (let i = 0; i < pharmacyNames.length; i++) {
    const isTest = pharmacyNames[i] === 'Test Pharmacy';
    const email = isTest ? 'test@pharmacy.com' : `pharmacy${i + 1}@example.com`;
    const password = isTest ? 'password' : 'password123';
    
    const user = await prisma.user.create({
      data: {
        email,
        password,
        name: `${pharmacyNames[i]} Owner`,
        role: 'PHARMACY',
        pharmacy: {
          create: {
            storeName: pharmacyNames[i],
            address: `${Math.floor(Math.random() * 100) + 1}, ${['Gomti Nagar', 'Hazratganj', 'Aliganj', 'Indira Nagar', 'Aminabad'][Math.floor(Math.random() * 5)]}, Lucknow`,
            latitude: randomCoordinate(LUCKNOW_LAT, 0.08),
            longitude: randomCoordinate(LUCKNOW_LNG, 0.08),
            rating: Number((4.0 + Math.random() * 0.9).toFixed(1)),
            totalReviews: Math.floor(Math.random() * 200) + 10,
            isOpen: true,
            hours: '08:00 AM - 11:00 PM',
            phone: `+9198765${Math.floor(10000 + Math.random() * 90000)}`,
            whatsappEnabled: Math.random() > 0.5,
            whatsappNumber: `+9198765${Math.floor(10000 + Math.random() * 90000)}`,
            verified: true,
          }
        }
      },
      include: { pharmacy: true }
    });
    pharmacies.push(user);
  }

  console.log('Seeding initial requests and reservations...');
  // Add some history for the test customer
  if (testCustomer.customer) {
    const medicines = ['Paracetamol 500mg', 'Amoxicillin 250mg', 'Cetirizine 10mg', 'Ibuprofen 400mg'];
    
    for (let i = 0; i < 3; i++) {
      const phar = pharmacies[i].pharmacy!;
      const req = await prisma.medicineRequest.create({
        data: {
          customerId: testCustomer.customer.id,
          medicineName: medicines[i],
          quantity: 2,
          latitude: LUCKNOW_LAT,
          longitude: LUCKNOW_LNG,
          searchRadius: 5.0,
          status: 'FULFILLED',
        }
      });

      const res = await prisma.reservation.create({
        data: {
          requestId: req.id,
          customerId: testCustomer.customer.id,
          pharmacyId: phar.id,
          status: 'COMPLETED',
          tokenPaid: true,
          tokenAmount: 15.0,
        }
      });

      await prisma.review.create({
        data: {
          reservationId: res.id,
          customerId: testCustomer.customer.id,
          pharmacyId: phar.id,
          rating: 5,
          comment: "Fast and reliable!",
        }
      });
    }
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import { faker } from '@faker-js/faker'
import { prisma } from './prisma/index.ts'

async function seedProperties() {
  console.log('Seeding properties...')

  const properties = Array.from({ length: 20 }, () => ({
    title: `${faker.number.int({ min: 1, max: 5 })} Bed ${faker.helpers.arrayElement(
      [
        'Apartment',
        'House',
        'Villa',
        'Townhouse',
        'Studio',
        'Penthouse',
        'Duplex',
      ],
    )} in ${faker.location.city()}`,
    description: faker.lorem.sentences({ min: 2, max: 4 }),
    address: faker.location.streetAddress({ useFullAddress: true }),
    price: faker.number.float({
      min: 50_000,
      max: 2_000_000,
      fractionDigits: 2,
    }),
    imageUrl: `https://picsum.photos/seed/${faker.string.alphanumeric(8)}/800/600`,
  }))

  await prisma.property.createMany({ data: properties })

  console.log(`Seeded ${properties.length} properties.`)
}

async function main() {
  await seedProperties()
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

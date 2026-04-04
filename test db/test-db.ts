import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const order = await prisma.order.create({
    data: {
      userId: 1,
      totalPrice: "300",
      status: "pending",
      items: "from test file"
    }
  })

  console.log(order)
}

main()

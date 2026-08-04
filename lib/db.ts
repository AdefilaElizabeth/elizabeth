import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

declare global {
  var prisma: PrismaClient | undefined;
}

let prisma: PrismaClient;

const getConnectionString = () => {
  return (
    process.env.DATABASE_URL ||
    "postgresql://postgres:postgres@localhost:5432/elizabeth"
  );
};

if (process.env.NODE_ENV === "production") {
  const adapter = new PrismaPg({
    connectionString: getConnectionString(),
  });
  prisma = new PrismaClient({ adapter });
} else {
  if (!global.prisma) {
    const adapter = new PrismaPg({
      connectionString: getConnectionString(),
    });
    global.prisma = new PrismaClient({ adapter });
  }
  prisma = global.prisma;
}

export { prisma };
export default prisma;

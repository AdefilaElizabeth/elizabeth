import { PrismaClient } from "./generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import path from "path";

declare global {
  var prisma: PrismaClient | undefined;
}

let prisma: PrismaClient;

const getDatabaseUrl = () => {
  const dbUrl = process.env.DATABASE_URL || "file:./dev.db";
  if (dbUrl.startsWith("file:")) {
    const relativePath = dbUrl.replace("file:", "");
    // Resolve relative to project root
    return "file:" + path.resolve(process.cwd(), relativePath);
  }
  return dbUrl;
};

if (process.env.NODE_ENV === "production") {
  const dbUrl = getDatabaseUrl();
  const adapter = new PrismaBetterSqlite3({
    url: dbUrl,
  });
  prisma = new PrismaClient({ adapter });
} else {
  if (!global.prisma) {
    const dbUrl = getDatabaseUrl();
    const adapter = new PrismaBetterSqlite3({
      url: dbUrl,
    });
    global.prisma = new PrismaClient({ adapter });
  }
  prisma = global.prisma;
}

export { prisma };
export default prisma;

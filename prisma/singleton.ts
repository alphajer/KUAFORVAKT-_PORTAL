// Prisma Singleton for Test Isolation
// Ensures single Prisma instance across test runs
import { PrismaClient } from '@prisma/client';

declare global {
	// eslint-disable-next-line no var
	var __prisma: PrismaClient | undefined;
}

let prisma: PrismaClient;

export function getPrisma(): PrismaClient {
	if (process.env.NODE_ENV === 'test' || !globalThis.__prisma) {
		prisma = new PrismaClient({
			log: process.env.DEBUG ? ['query', 'error', 'warn'] : ['error']
		});
		if (process.env.NODE_ENV === 'test') {
			globalThis.__prisma = prisma;
		}
	} else {
		prisma = globalThis.__prisma;
	}
	return prisma;
}

export function resetPrisma(): void {
	if (prisma) {
		prisma.$disconnect();
	}
	globalThis.__prisma = undefined;
}

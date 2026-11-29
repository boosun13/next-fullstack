import "server-only";
import type { BookStatus, Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

const bookListSelect = {
  id: true,
  title: true,
  author: true,
  status: true,
  rating: true,
} satisfies Prisma.BookSelect;

// 一覧表示に必要な列だけを返す（DTO）
export async function getBooks() {
  return prisma.book.findMany({
    select: bookListSelect,
    orderBy: { createdAt: "desc" },
  });
}

export type CreateBookInput = {
  title: string;
  author: string;
  status?: BookStatus;
  rating?: number | null;
  memo?: string | null;
};

export async function createBook(input: CreateBookInput) {
  return prisma.book.create({
    data: input,
    select: bookListSelect,
  });
}

export type BookListItem = Prisma.BookGetPayload<{
  select: typeof bookListSelect;
}>;

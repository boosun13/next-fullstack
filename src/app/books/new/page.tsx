import { Button, Field, Heading, Input, Link, Stack } from "@chakra-ui/react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { createBookAction } from "../actions";

export const metadata: Metadata = {
  title: "本を登録",
};

export default function NewBookPage() {
  return (
    <Stack gap={6} maxW="2xl" mx="auto" p={8}>
      <Heading as="h1" size="2xl">
        本を登録
      </Heading>

      <form action={createBookAction}>
        <Stack gap={4}>
          <Field.Root required>
            <Field.Label>
              タイトル
              <Field.RequiredIndicator />
            </Field.Label>
            <Input name="title" required />
          </Field.Root>

          <Field.Root required>
            <Field.Label>
              著者
              <Field.RequiredIndicator />
            </Field.Label>
            <Input name="author" required />
          </Field.Root>

          <Button type="submit" colorPalette="blue" alignSelf="flex-start">
            登録する
          </Button>
        </Stack>
      </form>

      <Link asChild colorPalette="blue">
        <NextLink href="/">← 一覧へ戻る</NextLink>
      </Link>
    </Stack>
  );
}

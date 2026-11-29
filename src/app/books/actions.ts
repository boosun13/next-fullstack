"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createBook } from "@/data/books";

export async function createBookAction(formData: FormData) {
  // TODO: 次の項目で zod によるバリデーションに置き換える
  const title = String(formData.get("title") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();

  await createBook({ title, author });

  // 一覧のキャッシュを更新してから、トップへ戻る（redirect 以降のコードは実行されない）
  revalidatePath("/");
  redirect("/");
}

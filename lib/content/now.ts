import type { NowContent } from "@/lib/types";
import { getValue, setValue } from "@/lib/content/store";

const KEY = "content:now";

const DEFAULT_NOW: NowContent = {
  updatedAt: new Date().toISOString().slice(0, 10),
  suAnda: "",
  ogreniyorum: "",
  uzerindeCalisiyorum: "",
  okuyorum: "",
  dusunuyorum: "",
};

export async function getNow(): Promise<NowContent> {
  const value = await getValue<NowContent>(KEY);
  return value ? { ...DEFAULT_NOW, ...value } : DEFAULT_NOW;
}

export async function updateNow(
  input: Omit<NowContent, "updatedAt">
): Promise<NowContent> {
  const next: NowContent = {
    ...input,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  await setValue(KEY, next);
  return next;
}

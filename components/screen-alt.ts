// "/projects/cathedralflow/approval-queue.jpg" -> "CathedralFlow screen: approval queue"
export function screenAlt(title: string, src: string) {
  const name = src.split("/").pop()!.replace(/\.\w+$/, "").replace(/-/g, " ");
  return `${title} screen: ${name}`;
}

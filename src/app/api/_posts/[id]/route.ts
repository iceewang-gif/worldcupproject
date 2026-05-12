import { prisma } from "../../../../lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const postId = Number(id);
  if (!Number.isInteger(postId)) {
    return Response.json({ error: "Invalid id" }, { status: 400 });
  }
  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: { comments: { orderBy: { createdAt: "asc" } } },
  });
  if (!post) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ post });
}

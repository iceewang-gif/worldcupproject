import { prisma } from "../../../lib/db";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid body" }, { status: 400 });
  }
  const { postId, nickname, content } = body as Record<string, unknown>;
  if (
    typeof postId !== "number" ||
    typeof nickname !== "string" ||
    typeof content !== "string" ||
    !nickname.trim() ||
    !content.trim()
  ) {
    return Response.json({ error: "昵称和内容均不能为空" }, { status: 400 });
  }
  if (content.length > 1000 || nickname.length > 30) {
    return Response.json({ error: "内容超出长度限制" }, { status: 400 });
  }
  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post) return Response.json({ error: "帖子不存在" }, { status: 404 });

  const comment = await prisma.comment.create({
    data: {
      postId,
      nickname: nickname.trim().slice(0, 30),
      content: content.trim().slice(0, 1000),
    },
  });
  return Response.json({ comment }, { status: 201 });
}

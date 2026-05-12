import { prisma } from "../../../lib/db";

export async function GET() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { comments: true } } },
    take: 50,
  });
  return Response.json({ posts });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid body" }, { status: 400 });
  }
  const { nickname, title, content } = body as Record<string, unknown>;
  if (
    typeof nickname !== "string" ||
    typeof title !== "string" ||
    typeof content !== "string" ||
    !nickname.trim() ||
    !title.trim() ||
    !content.trim()
  ) {
    return Response.json({ error: "昵称、标题、内容均不能为空" }, { status: 400 });
  }
  if (title.length > 100 || content.length > 5000 || nickname.length > 30) {
    return Response.json({ error: "内容超出长度限制" }, { status: 400 });
  }
  const post = await prisma.post.create({
    data: {
      nickname: nickname.trim().slice(0, 30),
      title: title.trim().slice(0, 100),
      content: content.trim().slice(0, 5000),
    },
  });
  return Response.json({ post }, { status: 201 });
}

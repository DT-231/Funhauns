import { hasSupabase } from "../../../../lib/content/supabase";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  if (!hasSupabase() || !/^[a-z0-9-]+\.jpg$/.test(name))
    return new Response(null, { status: 404 });
  return Response.redirect(
    new URL(
      "/storage/v1/object/public/funhaus-images/" + name,
      process.env.SUPABASE_URL,
    ),
    307,
  );
}

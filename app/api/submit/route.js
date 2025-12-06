export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();
    console.log("Form submission:", body);
    await new Promise(resolve => setTimeout(resolve, 500));
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
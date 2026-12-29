import { handleEnquiryPost } from "@/server/enquiry-http";
import { getCloudflareContext } from "@/server/cloudflare-context";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    getCloudflareContext();
    return handleEnquiryPost(request, {
      bindings: process.env,
      clientIp: request.headers.get("cf-connecting-ip")?.trim(),
    });
  } catch {
    return handleEnquiryPost(request);
  }
}

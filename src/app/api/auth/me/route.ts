import { getCurrentUser } from "@/features/auth/utils/getCurrentUser";
import { authJson } from "@/features/auth/utils/http";
export async function GET() {
  try { return authJson({ user: await getCurrentUser() }); }
  catch (error) {
    console.error("GET_ME_ERROR", error);
    return authJson({ message: "Something went wrong" }, 500);
  }
}

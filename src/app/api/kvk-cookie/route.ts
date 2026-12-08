import { auth } from "@/auth";
import { GetKvknummersByBsn } from "@/network/kvk/organisatieregister/fetchers/getKvknummersByBsn";
import { getKvkOptionsFromCookie } from "@/utils/kvknummer";
import { NextResponse, type NextRequest } from "next/server";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.bsn) {
    return new NextResponse("Niet ingelogd", { status: 401 });
  }

  const existingOptions = await getKvkOptionsFromCookie();
  const result = existingOptions.organisaties?.length
    ? existingOptions
    : await GetKvknummersByBsn(session.user.bsn);
  const kvkOpties = {
    ...result,
    organisaties: result.organisaties ?? [],
  };
  const response = NextResponse.redirect(new URL("/", request.url));

  response.cookies.set(
    "kvk",
    kvkOpties.organisaties?.[0]?.kvkNummer ?? "",
    cookieOptions,
  );
  response.cookies.set("kvkOpties", JSON.stringify(kvkOpties), cookieOptions);

  return response;
}

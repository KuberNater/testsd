import { NextResponse, type NextRequest } from "next/server";

export async function authMiddleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const sessionCookie = request.cookies.get("better-auth.session_token") || request.cookies.get("session_token");

    const publicPaths = ["/sign-in", "/sign-up"];
    const isPublicPath = publicPaths.includes(pathname);

    if (isPublicPath && sessionCookie) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    if (!isPublicPath && !sessionCookie) {
        return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    return NextResponse.next();
}

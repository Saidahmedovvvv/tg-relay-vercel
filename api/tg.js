export const config = { runtime: "edge" };

export default async function handler(request) {
  const url = new URL(request.url);
  const path = url.searchParams.get("p") || "";
  if (!path.startsWith("/bot")) {
    return new Response("Not Found", { status: 404 });
  }

  url.searchParams.delete("p");
  const qs = url.searchParams.toString();
  const targetUrl = `https://api.telegram.org${path}${qs ? `?${qs}` : ""}`;

  const headers = new Headers(request.headers);
  headers.delete("host");

  const response = await fetch(targetUrl, {
    method: request.method,
    headers,
    body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
  });

  return new Response(response.body, {
    status: response.status,
    headers: response.headers,
  });
}

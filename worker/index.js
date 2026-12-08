export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      url.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    const lastSegment = url.pathname.replace(/\/+$/, "").split("/").pop();
    if (lastSegment && (url.pathname.endsWith("/") || !lastSegment.includes("."))) {
      const candidate = new URL(url);
      candidate.pathname = url.pathname.replace(/\/+$/, "").replace(/\.html$/, "") + ".html";
      const found = await env.ASSETS.fetch(new Request(candidate, { method: "HEAD" }));
      if (found.ok) return Response.redirect(candidate.toString(), 301);
    }

    const notFound = await env.ASSETS.fetch(new Request(new URL("/404.html", url)));
    return new Response(notFound.body, { status: 404, headers: notFound.headers });
  },
};

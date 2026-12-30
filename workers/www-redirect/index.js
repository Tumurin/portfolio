export default {
  fetch(request) {
    // 直接保留原始路徑和查詢字串，避免把 // 開頭的路徑解析成另一個主機。
    const pathAndQuery = request.url.slice(new URL(request.url).origin.length);
    return new Response(null, {
      status: 301,
      headers: { Location: "https://tumurin.com" + pathAndQuery },
    });
  },
};

export default {
  async fetch(request) {
    // Client IP'yi kendimiz alıyoruz
    const clientIP = request.headers.get("CF-Connecting-IP") || "IP bulunamadı";

    return new Response(JSON.stringify({ ip: clientIP }), {
      headers: { "Content-Type": "application/json" },
    });
  }
};

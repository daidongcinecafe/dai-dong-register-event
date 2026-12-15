//WHAT COFFEE const DEFAULT_REGISTER_URL = "https://script.google.com/macros/s/AKfycbzf4iu6kZ_rnYXA1yEVnzqu2my9xVxrBmzeWcfnBLAZPOEWh8s7pcADwJaBDEIkOY9qOQ/exec";
//8MM FILM NIGHT
const DEFAULT_REGISTER_URL = "https://script.google.com/macros/s/AKfycbyemUE5LKb7P6HVve4km3EpGKATkdeLkNBKbE_JWv6Gpfzu7iJ-Bf1M_hZo7SdPdaLY/exec";

function renderPage(registerUrl) {
  const safeUrl = JSON.stringify(registerUrl);
  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#302119">
  <meta name="description" content="Đại Đồng Ciné Café — Event Registration">
  <title>Event Registration | Đại Đồng Ciné Café</title>
  <style>
    :root { color-scheme: light; --espresso:#302119; --cream:#f4ebdd; --caramel:#c58b55; --ink:#493326; }
    * { box-sizing:border-box; }
    html, body { margin:0; min-height:100%; background:var(--cream); color:var(--ink); font-family:Arial, Helvetica, sans-serif; }
    .shell { min-height:100svh; display:flex; flex-direction:column; }
    header { background:var(--espresso); color:var(--cream); padding:18px clamp(18px,4vw,48px); display:flex; align-items:center; justify-content:space-between; gap:16px; }
    .brand { font-size:13px; font-weight:700; letter-spacing:.16em; }
    .sub { margin-top:5px; font-size:10px; letter-spacing:.2em; opacity:.72; }
    .eyebrow { color:var(--caramel); font-size:10px; letter-spacing:.2em; text-transform:uppercase; }
    main { width:min(100%, 1040px); margin:0 auto; padding:clamp(22px,4vw,42px) clamp(14px,3vw,28px) 12px; flex:1; }
    .intro { display:flex; justify-content:space-between; align-items:end; gap:20px; margin-bottom:18px; }
    h1 { margin:7px 0 0; font-family:Georgia,serif; font-weight:400; font-size:clamp(27px,4vw,42px); color:var(--espresso); }
    .note { font-size:12px; line-height:1.6; color:#806d5d; max-width:260px; text-align:right; }
    .frame-wrap { background:#fff; border:1px solid #dfd0bd; border-radius:8px; overflow:hidden; min-height:70svh; box-shadow:0 12px 40px #30211912; }
    iframe { display:block; width:100%; min-height: min(82svh, 1100px); height:82svh; border:0; background:#fff; }
    .fallback { padding:14px 16px; text-align:center; font-size:12px; line-height:1.6; color:#806d5d; }
    .fallback a { color:#8b542b; font-weight:700; }
    footer { text-align:center; padding:18px; color:#8b7866; font-size:10px; letter-spacing:.12em; }
    @media(max-width:600px) {
      header { padding:15px 16px; }
      .intro { display:block; }
      .note { text-align:left; margin-top:9px; }
      main { padding:22px 10px 8px; }
      .frame-wrap { border-radius:5px; }
      iframe { height:calc(100svh - 150px); min-height:680px; }
    }
  </style>
</head>
<body>
  <div class="shell">
    <header>
      <div><div class="brand">ĐẠI ĐỒNG CINÉ CAFÉ</div><div class="sub">COFFEE · FILM · CULTURE · COMMUNITY</div></div>
      <div class="eyebrow">Event Registration</div>
    </header>
    <main>
      <div class="intro">
        <div><div class="eyebrow">Save your seat</div><h1>Event Registration</h1></div>
        <div class="note">Đăng ký tham gia sự kiện tại Đại Đồng Ciné Café.</div>
      </div>
      <section class="frame-wrap" aria-label="Registration form">
        <iframe id="register-frame" title="Đại Đồng Ciné Café Event Registration" loading="eager" allow="clipboard-write; fullscreen"></iframe>
        <div class="fallback">Nếu biểu mẫu không hiển thị, <a id="direct-link" href="#" target="_blank" rel="noopener">mở trang đăng ký trực tiếp</a>.</div>
      </section>
    </main>
    <footer>ĐẠI ĐỒNG CINÉ CAFÉ · COFFEE · FILM · CULTURE · COMMUNITY</footer>
  </div>
  <script>
    const registerUrl = ${safeUrl};
    document.getElementById("register-frame").src = registerUrl;
    document.getElementById("direct-link").href = registerUrl;
  </script>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, service: "dai-dong-register-event" }, {
        headers: { "Cache-Control": "no-store" }
      });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const registerUrl = env.REGISTER_APP_URL || DEFAULT_REGISTER_URL;
    const html = renderPage(registerUrl);
    return new Response(request.method === "HEAD" ? null : html, {
      headers: {
        "Content-Type": "text/html; charset=UTF-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin"
      }
    });
  }
};

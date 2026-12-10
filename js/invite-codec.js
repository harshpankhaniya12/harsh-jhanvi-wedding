/* =====================================================================
   Personalised invitation links (static, no database).
   A link carries ONLY: guest name, invitation type, language.
   Mobile numbers and other guest details never go into the link.
   Format:  ?g=<base64url(JSON)>.<checksum>
   The same guest always gets the same link, so regenerating never creates
   duplicates. Edited/corrupted links fall back to the general invitation.
   ===================================================================== */
(function (root) {
  const TYPES = ["individual", "couple", "family"];

  function b64urlEncode(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach(b => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function b64urlDecode(s) {
    s = s.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    const bin = atob(s);
    const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }
  // FNV-1a 32-bit → 6 base36 chars
  function checksum(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return (h % 2176782336).toString(36).padStart(6, "0");
  }

  function encode(guest) {
    const t = TYPES.includes(guest.type) ? guest.type : "family";
    const l = guest.lang === "en" ? "en" : "gu";
    const o = { n: String(guest.name).trim(), t: t[0], l };
    if (guest.seq > 1) o.i = guest.seq;   // 2nd, 3rd… guest with the same name gets a distinct link
    const payload = b64urlEncode(JSON.stringify(o));
    return payload + "." + checksum("hj27|" + payload);
  }

  function decode(code) {
    try {
      if (!code) return null;
      const [payload, sum] = code.split(".");
      if (!payload || sum !== checksum("hj27|" + payload)) return null;
      const o = JSON.parse(b64urlDecode(payload));
      if (!o.n) return null;
      const type = TYPES.find(x => x[0] === o.t) || "family";
      return { name: String(o.n).slice(0, 120), type, lang: o.l === "en" ? "en" : "gu" };
    } catch (e) { return null; }
  }

  function buildUrl(baseUrl, guest) {
    const base = baseUrl.replace(/[?#].*$/, "");
    return base + "?g=" + encode(guest);
  }

  root.InviteCodec = { encode, decode, buildUrl, TYPES };
})(window);

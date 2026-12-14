const http = require("http");
const fire = {
  alert_id: 6098475801,
  symbol: '={"currency-id":"JPY","session":"regular","symbol":"FX:NZDJPY"}',
  pro_symbol: '={"currency-id":"JPY","session":"regular","symbol":"FX:NZDJPY"}',
  resolution: "5", sound_file: null, sound_duration: 0, popup: true,
  cross_interval: false, message: "FIRE TEST greater 88.00",
  fire_time: "2026-11-13T17:30:00Z", bar_time: "2026-11-13T17:30:00Z",
  name: null, kinds: ["regular"], fire_id: 12346
};
const body = JSON.stringify({ channel: "pricealerts", text: { m: "alert_fired", p: fire } });
const req = http.request({ host: "127.0.0.1", port: 8290, path: "/_push", method: "POST", headers: { "content-type": "application/json", "content-length": Buffer.byteLength(body) } }, r => { console.log("HTTP " + r.statusCode); r.resume(); });
req.on("error", e => console.log("ERR " + e.message));
req.end(body);

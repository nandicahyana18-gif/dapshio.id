export async function onRequest(context) {
  const payload = {
    username: "tuwumiWXAdqg",
    buyer_sku_code: "test",
    customer_no: "087800001233",
    ref_id: "some1d",
    sign: "a47659b5af3b52fb57d4b8a3c069b11b"
  };

  const response = await fetch("https://digiflazz.com", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json"
    }
  });
}
    const url = new URL(request.url);
    if (url.pathname === "/api/tes-digiflazz") {
      const payload = {
        username: "tuwumiWXAdqg",
        buyer_sku_code: "test",
        customer_no: "087800001233",
        ref_id: "some1d",
        sign: "a47659b5af3b52fb57d4b8a3c069b11b"
      };
      const res = await fetch("https://digiflazz.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      return new Response(JSON.stringify(data, null, 2), {
        headers: { "Content-Type": "application/json" }
      });
    }

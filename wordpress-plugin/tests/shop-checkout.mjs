// Places a genuine WooCommerce order the way a shopper would, using the classic shortcode
// checkout form (?wc-ajax=checkout), ending at the hosted pay page URL.

export class Jar {
  cookies = new Map();
  absorb(res) {
    for (const sc of res.headers.getSetCookie()) {
      const kv = sc.split(';')[0];
      const i = kv.indexOf('=');
      this.cookies.set(kv.slice(0, i), kv.slice(i + 1));
    }
  }
  header() {
    return [...this.cookies].map(([k, v]) => `${k}=${v}`).join('; ');
  }
}

/** A tiny browser: sends the jar's cookies and follows redirects by hand. */
export async function browse(url, jar, init = {}) {
  let res = await fetch(url, { redirect: 'manual', ...init, headers: { cookie: jar.header(), ...(init.headers || {}) } });
  jar.absorb(res);
  for (let i = 0; i < 5 && res.status >= 300 && res.status < 400 && res.headers.get('location'); i++) {
    res = await fetch(new URL(res.headers.get('location'), url), { redirect: 'manual', headers: { cookie: jar.header() } });
    jar.absorb(res);
  }
  return res;
}

const BILLING = {
  first_name: 'Ada',
  last_name: 'Sandbox',
  address_1: '1 Test Street',
  address_2: '',
  city: 'Testville',
  state: 'CA',
  postcode: '90001',
  country: 'US',
  email: 'ada.sandbox@example.com',
  phone: '5555550100',
};

async function viaClassicForm({ SITE, jar, productId, php }) {
  await browse(`${SITE}/?add-to-cart=${productId}`, jar);
  const page = await (await browse(`${SITE}/checkout/`, jar)).text();
  const nonce = (page.match(/name="woocommerce-process-checkout-nonce"[^>]*value="([^"]+)"/) || page.match(/value="([^"]+)"[^>]*name="woocommerce-process-checkout-nonce"/) || [])[1];
  if (!nonce) throw new Error('Could not find the classic checkout nonce.');
  const form = new URLSearchParams({
    billing_first_name: BILLING.first_name, billing_last_name: BILLING.last_name, billing_country: BILLING.country,
    billing_address_1: BILLING.address_1, billing_city: BILLING.city, billing_state: BILLING.state, billing_postcode: BILLING.postcode,
    billing_phone: BILLING.phone, billing_email: BILLING.email, payment_method: 'hosted_card', terms: 'on', 'terms-field': '1',
    'woocommerce-process-checkout-nonce': nonce, _wp_http_referer: '/checkout/',
  });
  const res = await fetch(`${SITE}/?wc-ajax=checkout`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', cookie: jar.header() }, body: form });
  const body = await res.json();
  if (body.result !== 'success') {
    const why = String(body.messages || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    throw new Error(`checkout was refused: ${why.slice(0, 400)}`);
  }
  const id = await php(`$ids = wc_get_orders( array( 'limit' => 1, 'orderby' => 'id', 'order' => 'DESC', 'return' => 'ids' ) ); return (int) $ids[0];`);
  const key = await php(`return wc_get_order( ${id} )->get_order_key();`);
  return { orderId: id, key, redirect: body.redirect };
}

/**
 * @param {{SITE:string, php:(code:string)=>Promise<any>, affiliateId?:number, jar?:Jar}} o
 * @returns {Promise<{orderId:number, key:string, pi:string, redirect:string, jar:Jar}>}
 */
export async function placeOrder({ SITE, php, affiliateId, jar = new Jar() }) {
  const productId = await php(`return (int) get_option( 'hcp_test_product_id' );`);
  // Affiliatly's own visitor cookie, in the format its plugin parses: the shopper arrived through an affiliate link.
  if (affiliateId) jar.cookies.set('affiliatly_v3', `v3&id_user=12&id_token=tok123&aff_uid=${affiliateId}`);

  const placed = await viaClassicForm({ SITE, jar, productId, php });
  const pi = new URL(placed.redirect).searchParams.get('pi');
  return { ...placed, pi, jar };
}

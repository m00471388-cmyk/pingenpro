import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const stripeKey = Deno.env.get('STRIPE_SECRET_KEY');
    if (!stripeKey) throw new Error('STRIPE_SECRET_KEY not set');

    const { percent_off = 50, duration = 'forever', code = 'SAVE50' } = await req.json();

    // Create coupon
    const couponRes = await fetch('https://api.stripe.com/v1/coupons', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        percent_off: String(percent_off),
        duration,
        id: `PROMO_${code}_${Date.now()}`,
      }),
    });

    const coupon = await couponRes.json();
    if (coupon.error) throw new Error(coupon.error.message);

    // Create promotion code
    const promoRes = await fetch('https://api.stripe.com/v1/promotion_codes', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        coupon: coupon.id,
        code,
        active: 'true',
      }),
    });

    const promoCode = await promoRes.json();
    if (promoCode.error) throw new Error(promoCode.error.message);

    return new Response(JSON.stringify({ 
      success: true, 
      coupon_id: coupon.id, 
      promo_code: promoCode.code,
      promo_code_id: promoCode.id,
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

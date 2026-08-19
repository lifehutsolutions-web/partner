// Cloudflare Pages Function: /api/webhooks/sale
// Direct generic webhook receiver for Supabase or custom backend orders

interface Env {
  VITE_FIREBASE_PROJECT_ID?: string;
  VITE_FIREBASE_API_KEY?: string;
}

export async function onRequestPost(context: { request: Request; env: Env }) {
  try {
    const { request, env } = context;
    const body: any = await request.json();

    const orderId = body.orderId || body.order_id || `ORD-${Date.now()}`;
    const partnerId = (body.partnerId || body.partner_id || body.ref || '').trim();
    const couponCode = (body.couponCode || body.coupon || '').trim().toUpperCase();
    const productId = body.productId || body.product_id || 'prod-general';
    const productName = body.productName || body.product_name || 'Lifehut Solution';
    const orderValue = Number(body.orderValue || body.amount || 0);
    const commissionRate = Number(body.commissionRate || 15);
    const commissionAmount = Number(body.commissionAmount || ((orderValue * commissionRate) / 100).toFixed(2));
    const customerName = body.customerName || body.customer_name || 'Client';
    const customerEmail = body.customerEmail || body.customer_email || 'client@business.in';

    const saleRecord = {
      id: `sale-${Date.now()}`,
      orderId,
      partnerId: partnerId || (couponCode ? `COUPON-${couponCode}` : 'DIRECT'),
      couponCode,
      productId,
      productName,
      orderValue,
      commissionRate,
      commissionAmount,
      customerName,
      customerEmailMasked: customerEmail ? customerEmail.replace(/(.{2})(.*)(?=@)/, '$1***') : 'client***@business.in',
      date: new Date().toISOString().split('T')[0],
      source: body.source || 'Direct Checkout Webhook',
      paymentMethod: body.paymentMethod || 'Razorpay',
      status: 'Approved',
      campaignName: body.campaignName || 'Partner Referral',
      timestamp: Date.now(),
    };

    const projectId = env.VITE_FIREBASE_PROJECT_ID || 'lifehut-partner-portal';
    const apiKey = env.VITE_FIREBASE_API_KEY || '';

    if (projectId && !projectId.includes('placeholder')) {
      const firestoreUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/sales?documentId=${saleRecord.id}${apiKey ? `&key=${apiKey}` : ''}`;
      
      const firestoreDoc = {
        fields: {
          id: { stringValue: saleRecord.id },
          orderId: { stringValue: saleRecord.orderId },
          partnerId: { stringValue: saleRecord.partnerId },
          productId: { stringValue: saleRecord.productId },
          productName: { stringValue: saleRecord.productName },
          orderValue: { doubleValue: saleRecord.orderValue },
          commissionRate: { doubleValue: saleRecord.commissionRate },
          commissionAmount: { doubleValue: saleRecord.commissionAmount },
          customerName: { stringValue: saleRecord.customerName },
          customerEmailMasked: { stringValue: saleRecord.customerEmailMasked },
          date: { stringValue: saleRecord.date },
          source: { stringValue: saleRecord.source },
          status: { stringValue: saleRecord.status },
          paymentMethod: { stringValue: saleRecord.paymentMethod },
          couponCode: { stringValue: saleRecord.couponCode },
          campaignName: { stringValue: saleRecord.campaignName },
          timestamp: { integerValue: saleRecord.timestamp.toString() },
        },
      };

      try {
        await fetch(firestoreUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(firestoreDoc),
        });
      } catch (fsErr) {
        console.error('Failed writing to Firestore via REST:', fsErr);
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Affiliate sale recorded successfully',
        sale: saleRecord,
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );
  } catch (err: any) {
    return new Response(
      JSON.stringify({
        success: false,
        error: err.message || 'Internal Server Error',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

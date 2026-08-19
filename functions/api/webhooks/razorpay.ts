// Cloudflare Pages Function: /api/webhooks/razorpay
// Handles Razorpay webhooks (payment.captured, order.paid, subscription.charged)
// and records affiliate sales in Firebase Firestore.

interface Env {
  VITE_FIREBASE_PROJECT_ID?: string;
  VITE_FIREBASE_API_KEY?: string;
  RAZORPAY_WEBHOOK_SECRET?: string;
}

export async function onRequestPost(context: { request: Request; env: Env }) {
  try {
    const { request, env } = context;
    const bodyText = await request.text();
    let body: any;

    try {
      body = JSON.parse(bodyText);
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON payload' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const event = body.event;
    const payload = body.payload;

    if (!payload) {
      return new Response(JSON.stringify({ message: 'No payload found in webhook event' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Extract payment or subscription entity
    const payment = payload.payment?.entity || payload.order?.entity || {};
    const notes = payment.notes || payload.subscription?.entity?.notes || {};

    const partnerId = (notes.partnerId || notes.ref || notes.partner_id || notes.partner || '').trim();
    const couponCode = (notes.couponCode || notes.coupon || notes.discount_code || '').trim().toUpperCase();
    const productId = (notes.productId || notes.product_id || 'prod-general').trim();
    const rawProductName = (notes.productName || notes.product_name || 'Lifehut Solution').trim();

    // Determine order value (Razorpay amount is in paise, so divide by 100)
    const amountInPaise = Number(payment.amount || 0);
    const orderValue = amountInPaise > 0 ? amountInPaise / 100 : Number(notes.orderValue || 0);

    const orderId = payment.order_id || payment.id || `ORD-${Date.now()}`;
    const customerEmail = payment.email || 'customer@business.in';
    const customerContact = payment.contact || '';
    const customerName = (notes.customerName || customerEmail.split('@')[0] || 'Client').trim();

    // Default 15% commission unless specified in notes or product
    const commissionRate = Number(notes.commissionRate || 15);
    const commissionAmount = Number(((orderValue * commissionRate) / 100).toFixed(2));

    const saleRecord = {
      id: `sale-${Date.now()}`,
      orderId,
      partnerId: partnerId || (couponCode ? `COUPON-${couponCode}` : 'DIRECT'),
      partnerEmail: notes.partnerEmail || '',
      couponCode: couponCode || '',
      productId,
      productName: rawProductName,
      orderValue,
      commissionRate,
      commissionAmount,
      customerName,
      customerEmailMasked: customerEmail ? customerEmail.replace(/(.{2})(.*)(?=@)/, '$1***') : 'client***@business.in',
      customerContact: customerContact ? `${customerContact.slice(0, 3)}****${customerContact.slice(-2)}` : '',
      date: new Date().toISOString().split('T')[0],
      source: `Razorpay (${event || 'payment.captured'})`,
      paymentMethod: payment.method || 'UPI/Card',
      status: 'Approved',
      campaignName: notes.campaignName || 'Organic Referral',
      timestamp: Date.now(),
    };

    const projectId = env.VITE_FIREBASE_PROJECT_ID || 'lifehut-partner-portal';
    const apiKey = env.VITE_FIREBASE_API_KEY || '';

    // If Firebase Project ID is configured, write directly to Firestore REST API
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
        message: 'Razorpay webhook processed successfully',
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

// Handle CORS OPTIONS preflight
export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Razorpay-Signature',
    },
  });
}

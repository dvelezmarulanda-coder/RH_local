import { MercadoPagoConfig, Preference } from 'mercadopago';

// NOTA: Reemplaza este token con tu Access Token real de Mercado Pago Developers
const MP_ACCESS_TOKEN = "TU_ACCESS_TOKEN_AQUI";

const client = new MercadoPagoConfig({ accessToken: MP_ACCESS_TOKEN });

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { items, customer } = JSON.parse(req.body);

    // Crear la preferencia de pago
    const preference = new Preference(client);
    
    const result = await preference.create({
      body: {
        items: items.map(item => ({
          id: item.id,
          title: item.name,
          quantity: Number(item.quantity),
          unit_price: Number(item.wholesale_price || item.price),
          currency_id: 'COP'
        })),
        payer: {
          name: customer.name,
          phone: { number: customer.phone },
          address: { street_name: customer.address }
        },
        back_urls: {
          success: `${req.headers.origin}/?status=success`,
          failure: `${req.headers.origin}/?status=failure`,
          pending: `${req.headers.origin}/?status=pending`
        },
        auto_return: 'approved',
        notification_url: `${req.headers.origin}/api/webhook` // Opcional para IPN
      }
    });

    // Devolvemos el punto de inicio del pago
    res.status(200).json({ init_point: result.init_point });
  } catch (error) {
    console.error("Error Mercado Pago:", error);
    res.status(500).json({ error: error.message });
  }
}

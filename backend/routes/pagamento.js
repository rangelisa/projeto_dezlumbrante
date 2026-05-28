const express = require('express');
const router = express.Router();

const { client, Preference } = require('../config/mercadoPago');

router.post('/criar-pagamento', async (req, res) => {
  try {
    const { itens } = req.body;

    const preference = new Preference(client);

    const response = await preference.create({
      body: {
        items: itens.map((item) => ({
          title: item.nome,
          quantity: item.quantidade,
          unit_price: Number(item.preco),
          currency_id: 'BRL',
        })),
        payment_methods: {
          excluded_payment_types: [
            { id: 'ticket' } // remove boleto se quiser, ou deixa
          ],
          installments: 1,
        },
      },
    });

    res.json({
      success: true,
      init_point: response.init_point,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      error: 'Erro ao criar pagamento',
    });
  }
});

module.exports = router;
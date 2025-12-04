import { cache } from '../create-invoice';

export default function handler(req,res){
    const { id } = req.query;
    const inv = cache[id];
    if(!inv) return res.status(404).send('Invoice not found');

    const total = Number(inv.amount)+Number(inv.admin);

    res.setHeader('Content-Type','text/html');
    res.end(`
    <html><body style="font-family:Arial;background:#001933;color:white;padding:20px">
    <h2>Invoice NeoPay</h2>
    <p>ID: ${id}</p>
    <p>Metode: ${inv.method}</p>
    <p>Payload: ${inv.payload}</p>
    <p>Amount: Rp ${inv.amount}</p>
    <p>Admin: Rp ${inv.admin}</p>
    <h3>Total: Rp ${total}</h3>

    ${inv.qrisImage ? `<img src="${inv.qrisImage}" width="250" />` : ''}

    <br><br><a href="/" style="color:#4db8ff;">Kembali</a>
    </body></html>
    `);
}
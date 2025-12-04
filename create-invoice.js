import { nanoid } from 'nanoid';
import QRCode from 'qrcode';

let cache = {}; // ephemeral memory

export default async function handler(req,res){
    if(req.method!=='POST') return res.status(405).end();
    const {amount,method,payload,admin} = req.body;
    const id = nanoid();

    let qrisImage = null;

    if(method === 'qris'){
        qrisImage = await QRCode.toDataURL(payload);
    }

    cache[id] = {
        amount, method, payload, admin,
        qrisImage,
        created: Date.now()
    };

    res.json({id});
}

export { cache };
import { http, HttpResponse } from 'msw';

import { baseHandlers } from '@/mocks/modules/handlers/baseHandler';
import { order_service } from '@/mocks/modules/services/order_service';
import { BASE_URL, ENDPOINT } from "@utils/config.js";

const [BASE_ENDPOINT, SERVICE] = [`${BASE_URL}/${ENDPOINT.ORDER}`, order_service]


export const orderHandlers = [

  // POST: CREATE
  http.post(`${BASE_ENDPOINT}/me`, async ({ request }) => { 
      const body = await request.json()
      const newData = await SERVICE.create(body); 
      if (!newData) {
        return HttpResponse.json(
          { message: 'No se pudo crear el item' }, 
          { status: 400 }
        );
      }
      return HttpResponse.json( 
        { orderId:newData.id, failed: newData.failed}, 
        { status: 201 });
    }),

  // GET: PAGE
  http.get(`${BASE_ENDPOINT}/me/history`, ({ request }) => {
    const list = SERVICE.filterPageItem(request);
    if (!list) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(list);
  }),

  http.get(`${BASE_ENDPOINT}/me/lastOrder`, ({ request }) => {
    const list = SERVICE.getLastOrder(request);
    if (!list) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(list);
  }),

  http.put(`${BASE_ENDPOINT}/me/cancel/:id`, ({ params }) => {
    const id = String(params.id);
    const list = SERVICE.cancel(id);
    if (!list) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(list);
  }),



  ...(baseHandlers(BASE_ENDPOINT, SERVICE)),

];
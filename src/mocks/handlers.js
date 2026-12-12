import { http, HttpResponse, delay } from 'msw';

let serverVersion = 1;

export const handlers = [
  http.post('/api/trip/mutations', async ({ request }) => {
    const body = await request.json();
    await delay(450);

    const mode = localStorage.getItem('trip-mock-error');

    if (mode === '500') {
      return HttpResponse.json(
        { message: 'Simulated server error' },
        { status: 500 }
      );
    }

    if (mode === '409' || (body.version && body.version < serverVersion)) {
      return HttpResponse.json(
        {
          version: serverVersion,
          ...body,
          title: 'Server copy: updated itinerary'
        },
        { status: 409 }
      );
    }

    serverVersion += 1;
    return HttpResponse.json({ ok: true, version: serverVersion });
  })
];

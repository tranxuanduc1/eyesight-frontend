import { type NextRequest } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
    const backendUrl = `${process.env.API_BASE_URL}/chatbot/message`;

    const forwardHeaders = new Headers();
    const auth = request.headers.get('authorization');
    if (auth) forwardHeaders.set('authorization', auth);
    const contentType = request.headers.get('content-type');
    if (contentType) forwardHeaders.set('content-type', contentType);

    const upstream = await fetch(backendUrl, {
        method: 'POST',
        headers: forwardHeaders,
        body: request.body,
        // @ts-ignore — duplex required for streaming request body in Node.js fetch
        duplex: 'half',
    });

    return new Response(upstream.body, {
        status: upstream.status,
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
        },
    });
}

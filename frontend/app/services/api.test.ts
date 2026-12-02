import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiGet, apiPost } from './api';

afterEach(() => vi.unstubAllGlobals());

describe('API client', () => {
  it('sends credentialed GET requests and returns decoded JSON', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ items: [] }), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(apiGet('/products')).resolves.toEqual({ items: [] });
    expect(fetchMock).toHaveBeenCalledWith(`${process.env.NEXT_PUBLIC_API_URL}/products`, expect.objectContaining({ method: 'GET', credentials: 'include' }));
  });

  it('serializes POST bodies and surfaces API error messages', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ message: 'Invalid product' }), { status: 400 }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(apiPost('/products', { name: 'Mug' })).rejects.toThrow('Invalid product');
    expect(fetchMock).toHaveBeenCalledWith(`${process.env.NEXT_PUBLIC_API_URL}/products`, expect.objectContaining({ body: '{"name":"Mug"}' }));
  });
});

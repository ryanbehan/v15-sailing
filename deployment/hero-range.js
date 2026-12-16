// Workers Static Assets returns the whole file for Range. Safari probes MP4s
// with bytes=0-1. Only buffer the four small hero files on a range hit.
export async function serveHeroClip(request, asset, headers) {
  headers.set('Accept-Ranges', 'bytes');
  const range = request.headers.get('Range')?.match(/^bytes=(\d*)-(\d*)$/i);
  const validator = request.headers.get('If-Range');
  if (request.method !== 'GET' || !range || (!range[1] && !range[2]) ||
      (validator && (!validator.startsWith('"') || validator !== headers.get('ETag')))) {
    return new Response(asset.body, { headers });
  }

  const bytes = await asset.arrayBuffer();
  const size = bytes.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(size - 1, Number(range[2])) : size - 1;
  headers.delete('Content-Length');
  if (start > end || start >= size) {
    headers.set('Content-Range', 'bytes */' + size);
    return new Response(null, { status: 416, headers });
  }
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  return new Response(new Uint8Array(bytes, start, end - start + 1), { status: 206, headers });
}

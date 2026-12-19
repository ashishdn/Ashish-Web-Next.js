import { isAdminAuthenticated, isSameOriginRequest } from '@/lib/admin-auth';
import { createUploadSignature, isCloudinaryConfigured } from '@/lib/cloudinary';

export const dynamic = 'force-dynamic';

// POST (not GET) so the browser sends an Origin header for the same-origin check.
export async function POST(request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: 'Sign in to upload images.' }, { status: 401 });
  }
  if (!isSameOriginRequest(request)) {
    return Response.json({ error: 'Request origin was not accepted.' }, { status: 403 });
  }
  if (!isCloudinaryConfigured()) {
    return Response.json(
      { error: 'Image uploads are not set up. Add the CLOUDINARY_* environment variables.' },
      { status: 503 }
    );
  }

  return Response.json(createUploadSignature(), {
    headers: { 'Cache-Control': 'no-store' },
  });
}

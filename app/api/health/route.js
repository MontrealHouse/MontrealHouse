import { withRoute } from '@/lib/server/with-route';

const ROUTE_NAME = 'health';

const handleHealth = () => ({ ok: true, data: { status: 'ok' } });

const GET = withRoute(ROUTE_NAME, handleHealth);

export { GET };

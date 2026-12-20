import { headers } from 'next/headers';

const FORWARDED_FOR_HEADER = 'x-forwarded-for';
const REAL_IP_HEADER = 'x-real-ip';
const ADDRESS_SEPARATOR = ',';
const UNKNOWN_ADDRESS = 'unknown';

const getClientIp = async () => {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get(FORWARDED_FOR_HEADER);

  if (forwardedFor) {
    const [clientAddress] = forwardedFor.split(ADDRESS_SEPARATOR);

    return clientAddress.trim();
  }

  return requestHeaders.get(REAL_IP_HEADER) ?? UNKNOWN_ADDRESS;
};

export { getClientIp };

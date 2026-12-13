import {getDeployStore} from '@netlify/blobs';
import {handleReader} from '../../reader-server/handler.mjs';

export default function readerPreview(request, context) {
  return handleReader(request, {
    deployContext: context?.deploy?.context,
    openStore: () => getDeployStore('club-reader-preview',{consistency:'strong'})
  });
}

export const config = {
  path: '/api/reader',
  rateLimit: {action:'rate_limit',aggregateBy:['ip','domain'],windowSize:60,windowLimit:180}
};

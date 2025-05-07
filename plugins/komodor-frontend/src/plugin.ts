import {
    createApiFactory,
    createPlugin,
    createRoutableExtension, discoveryApiRef, fetchApiRef,
} from '@backstage/core-plugin-api';

import { rootRouteRef } from './routes';
import {KomodorApiClient, komodorApiRef} from "./apis.ts";

export const komodorPlugin = createPlugin({
  id: 'komodor',
  routes: {
    root: rootRouteRef,
  },
  apis: [
    createApiFactory({
      api: komodorApiRef,
      deps: { discoveryApi: discoveryApiRef, fetchApi: fetchApiRef },
      factory: ({ discoveryApi, fetchApi }) => new KomodorApiClient({discoveryApi, fetchApi}),
    }),
  ],
});

export const KomodorPage = komodorPlugin.provide(
  createRoutableExtension({
    name: 'KomodorPage',
    component: () =>
      import('./components/container').then(m => m.Container),
    mountPoint: rootRouteRef,
  }),
);

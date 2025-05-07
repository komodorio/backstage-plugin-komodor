import { Container } from './Container.tsx';
import { rest } from 'msw';
import { setupServer } from 'msw/node';

import {
  registerMswTestHooks,
  renderInTestApp,
  TestApiProvider,
  mockApis
} from '@backstage/test-utils';
import { Entity } from '@backstage/catalog-model';
import { EntityProvider } from '@backstage/plugin-catalog-react';
import { kubernetesApiRef, kubernetesAuthProvidersApiRef } from '@backstage/plugin-kubernetes-react';
import { useKubernetesObjects } from '@backstage/plugin-kubernetes-react';
import { komodorApiRef } from '../../apis.ts';

// Best example i've found for testing a plugin tsx component: https://github.com/backstage/backstage/blob/master/plugins/kubernetes/src/KubernetesContent.test.tsx

jest.mock('@backstage/plugin-kubernetes-react', () => ({
  ...jest.requireActual('@backstage/plugin-kubernetes-react'),
  useKubernetesObjects: jest.fn(),
}));

const mockEntity: Entity = {
  apiVersion: 'backstage.io/v1alpha1',
  kind: 'Component',
  metadata: {
    name: 'test-service',
  },
  spec: {},
};

describe('Container Rendering', () => {
  const server = setupServer();
  // Enable sane handlers for network requests
  registerMswTestHooks(server);

  // setup mock response
  beforeEach(() => {
    jest.clearAllMocks();
    server.use(
      rest.get('/health/risks*', (_, res, ctx) => res(ctx.status(200), ctx.json({}))),
      rest.post('/services/search*', (_, res, ctx) => res(ctx.status(200), ctx.json({}))),
    );
  });

  it('should render', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    (useKubernetesObjects as any).mockReturnValue({
      kubernetesObjects: {
        items: [],
      },
      error: undefined,
    });

    const {container} = await renderInTestApp(
      <TestApiProvider
        apis={[
          [kubernetesApiRef, mockApis as any],
          [kubernetesAuthProvidersApiRef, mockApis.permission() as any],
          [komodorApiRef, mockApis as any],
        ]}
      >        <EntityProvider entity={mockEntity}>
          <Container />
        </EntityProvider>
      </TestApiProvider>
    );

    expect(errorSpy).not.toHaveBeenCalled();

    expect(
      container
    ).toHaveTextContent('')

    errorSpy.mockRestore();

  });
});

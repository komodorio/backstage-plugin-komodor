# Komodor Backstage Plugin

This is the **Komodor** plugin for Backstage.

*The plugin was generated using the Backstage CLI.*

The Komodor plugin integrates Komodor’s Kubernetes service health and risk data directly into Backstage entity pages. It currently provides:

* **Services:** Kubernetes workloads fetched from Komodor and displayed within Backstage.
* **Health Risks:** Includes availability issues, misconfigurations, unhealthy services, and other risk categories that could affect your workloads.

---

## Requirements

This plugin has been developed and tested with the following dependencies:

* Backstage: `1.38.0`
* Node.js: `LTS/Iron (v20)`
* Yarn: `4.4.1`
* Backstage Kubernetes plugins:

  * `@backstage/plugin-kubernetes-common: ^0.9.4`
  * `@backstage/plugin-kubernetes-react: ^0.5.5`

Refer to [Backstage’s documentation](https://backstage.io/docs/getting-started/) for additional setup instructions and requirements.

---

## Getting Started

### 1. Install the plugin

* **Recommended (once published):** Add the plugin using `yarn add`.
* **For now:** Clone this repository and run `yarn install` to set up dependencies locally.

### 2. Obtain your Komodor API key

Log into Komodor and generate an API key. The plugin uses this key to query Komodor’s API, so ensure it has the required permissions to access your service data.

### 3. Set the API key as an environment variable

Example:

```bash
export KOMODOR_API_KEY=your-api-key-here
```

### 4. Configure the Backstage proxy

In `app-config.yaml`, add the following under the `proxy` section:

```yaml
proxy:
  endpoints:
    '/komodor':
      target: 'https://api.komodor.com/api/v2'
      allowedHeaders: ['X-API-KEY']
      headers:
        X-API-KEY: ${KOMODOR_API_KEY}
```

### 5. Update your EntityPage

In your Backstage app, locate `packages/app/src/components/catalog/EntityPage.tsx` (or wherever you’ve implemented your custom EntityPage).

Add the following:

```tsx
import { isKubernetesAvailable } from '@backstage/plugin-kubernetes'; // Kubernetes dependency
import { KomodorPage } from "@komodorio/backstage-plugin-komodor-frontend";

// Inside your serviceEntityPage routes:
<EntityLayout.Route path="/komodor" title="Komodor" if={isKubernetesAvailable}>
  <EntitySwitch>
    <EntitySwitch.Case>
      <KomodorPage />
    </EntitySwitch.Case>
  </EntitySwitch>
</EntityLayout.Route>
```

### 6. Verify setup

A **Komodor** tab should now be visible on your entity pages, displaying service and health data. For assistance, contact [yotam@komodor.io](mailto:yotam@komodor.io).

---

## Screenshots

*Coming soon.*

Example: The Komodor tab for a **Deployment** named `payments-service` in the `production` cluster, showing a **Health Risk: CrashLoopBackOff incidents.**

**Screenshot Placeholder:**
`/docs/screenshots/komodor-tab-payments-service-production.png`

---

## Development Notes

### Running the example app

This plugin is integrated into the example app within the repository. To test:

```bash
yarn start
```

Then open [http://localhost:3000/komodor](http://localhost:3000/komodor) in your browser.

### Serving the plugin in isolation

For faster development iterations, serve the plugin standalone:

```bash
cd packages/plugin-komodor
yarn start
```

This provides hot reloads and quicker feedback during development. The setup is documented in the [`/dev`](./dev) directory. This mode is intended for local development only.

---

## Testing & Troubleshooting

*TBD*

We plan to expand this section with common troubleshooting steps. Possible topics:

* **API key issues:** Check that the `KOMODOR_API_KEY` environment variable is set correctly and has the necessary permissions.
* **Proxy misconfigurations:** Confirm that the `/komodor` proxy endpoint is properly defined in your `app-config.yaml`.
* **Kubernetes plugin dependency:** Verify that the Kubernetes plugin is functional, as Komodor depends on it.
* **Network errors:** Use browser developer tools to check network requests and console errors for debugging.

---

## Roadmap

We plan to evolve the Komodor plugin based on user feedback. A key upcoming feature:

* **Root Cause Analysis (Claudia):** Integration with Komodor’s AI-powered investigation tool to automatically analyze incidents, logs, and manifests, surfacing the likely root cause and actionable resolution steps directly within Backstage.

import { cloudflareTest } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

// 2026-12-31 Joy Ziteng https://github.com/joyziteng
// Migrated to the @cloudflare/vitest-pool-workers 0.13 configuration style
// (the `./config` subpath with `defineWorkersConfig` was removed in 0.13;
// see the package's `vitest-v3-to-v4` codemod). Combined with vitest 4 and
// wrangler 4.59+, this is the first combination in which `npm test` actually
// starts the Workers runtime on this project — previously the test runner
// died with «No such module "node:vm"» / «No such module "cloudflare:test-internal"».
export default defineConfig({
    plugins: [
        cloudflareTest({
            wrangler: { configPath: './wrangler.toml' },
            miniflare: {
                bindings: {
                    AZ_STORAGE_TEST_URL_SEGMENT: 'urlcopytest/some-container/some_file.dat',
                },
            },
        }),
    ],
});

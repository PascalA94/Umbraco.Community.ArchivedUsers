import { UmbContextConsumerController as e } from "@umbraco-cms/backoffice/context-api";
import { UMB_COLLECTION_CONTEXT as t } from "@umbraco-cms/backoffice/collection";
// src/bulk-actions/reload-collection.ts
async function n(n) {
	await (await new e(n, t).asPromise().catch(() => void 0))?.loadCollection();
}
export { n as t };

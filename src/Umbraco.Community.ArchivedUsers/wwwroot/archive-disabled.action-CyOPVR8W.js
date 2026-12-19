import { t as e } from "./archived-users.api-DElDPivr.js";
import { t } from "./archive-status.context-token-BNsNAZBd.js";
import { t as n } from "./archive-confirm.modal-token-vGuUZPCT.js";
import { t as r } from "./notify-Cupf-rCN.js";
import { t as i } from "./reload-collection-4-uqTyDc.js";
import { UmbCollectionActionBase as a } from "@umbraco-cms/backoffice/collection";
import { UmbContextConsumerController as o } from "@umbraco-cms/backoffice/context-api";
import { umbOpenModal as s } from "@umbraco-cms/backoffice/modal";
// src/collection-action/archive-disabled.action.ts
var c = class extends a {
	async execute() {
		let a = await new o(this, t).asPromise().catch(() => void 0), c = await a?.config(), { data: l } = await e.previewCleanUp(this);
		if (!l) return;
		let u = await s(this, n, { data: {
			mode: "cleanUp",
			count: l.count,
			sampleNames: l.sample.map((e) => e.name),
			requireReason: c?.requireReason ?? !1
		} }).catch(() => void 0);
		if (!u || l.count === 0) return;
		let { data: d } = await e.cleanUp(this, u.reason);
		d && (await r(this, d, "archive"), await a?.refresh(), await i(this));
	}
};
export { c as ArchivedUsersArchiveDisabledCollectionAction, c as api };

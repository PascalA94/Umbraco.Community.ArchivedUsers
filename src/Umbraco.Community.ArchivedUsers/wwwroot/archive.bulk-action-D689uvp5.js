import { t as e } from "./archived-users.api-DElDPivr.js";
import { t } from "./archive-status.context-token-BNsNAZBd.js";
import { t as n } from "./archive-confirm.modal-token-vGuUZPCT.js";
import { t as r } from "./notify-Cupf-rCN.js";
import { t as i } from "./reload-collection-4-uqTyDc.js";
import { UmbEntityBulkActionBase as a } from "@umbraco-cms/backoffice/entity-bulk-action";
import { umbOpenModal as o } from "@umbraco-cms/backoffice/modal";
// src/bulk-actions/archive.bulk-action.ts
var s = class extends a {
	async execute() {
		if (!this.selection.length) return;
		let a = await this.getContext(t), s = await a?.config(), c = await o(this, n, { data: {
			mode: "archive",
			count: this.selection.length,
			requireReason: s?.requireReason ?? !1
		} }).catch(() => void 0);
		if (!c) return;
		let { data: l } = await e.archive(this, [...this.selection], c.reason);
		l && (await r(this, l, "archive"), await a?.refresh(), await i(this));
	}
};
export { s as ArchivedUsersArchiveBulkAction, s as api };

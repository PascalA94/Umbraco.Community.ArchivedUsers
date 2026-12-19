import { t as e } from "./archived-users.api-DElDPivr.js";
import { t } from "./archive-status.context-token-BNsNAZBd.js";
import { t as n } from "./archive-confirm.modal-token-vGuUZPCT.js";
import { t as r } from "./notify-Cupf-rCN.js";
import { t as i } from "./refresh-user-CXd-0vyO.js";
import { UmbEntityActionBase as a } from "@umbraco-cms/backoffice/entity-action";
import { umbOpenModal as o } from "@umbraco-cms/backoffice/modal";
// src/entity-actions/unarchive.action.ts
var s = class extends a {
	async execute() {
		let a = this.args.unique;
		if (!a) throw Error("No user to unarchive.");
		let s = await (await this.getContext(t))?.config();
		if (!await o(this, n, { data: {
			mode: "unarchive",
			count: 1,
			requireReason: s?.requireReason ?? !1
		} }).catch(() => void 0)) return;
		let { data: c } = await e.unarchive(this, [a]);
		c && (await r(this, c, "unarchive"), await i(this, [a], !1));
	}
};
export { s as ArchivedUsersUnarchiveEntityAction, s as api };

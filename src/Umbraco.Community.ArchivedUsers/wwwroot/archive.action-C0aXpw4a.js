import { t as e } from "./archived-users.api-DElDPivr.js";
import { t } from "./archive-status.context-token-BNsNAZBd.js";
import { n } from "./predicates-ButY-AVv.js";
import { t as r } from "./archive-confirm.modal-token-vGuUZPCT.js";
import { t as i } from "./notify-Cupf-rCN.js";
import { t as a } from "./refresh-user-CXd-0vyO.js";
import { UmbEntityActionBase as o } from "@umbraco-cms/backoffice/entity-action";
import { umbOpenModal as s } from "@umbraco-cms/backoffice/modal";
import { UMB_USER_WORKSPACE_CONTEXT as c } from "@umbraco-cms/backoffice/user";
// src/entity-actions/archive.action.ts
var l = class extends o {
	async execute() {
		let o = this.args.unique;
		if (!o) throw Error("No user to archive.");
		let l = await (await this.getContext(t))?.config(), u = (await this.getContext(c).catch(() => void 0))?.getData(), d = await s(this, r, { data: {
			mode: "archive",
			count: 1,
			requireReason: l?.requireReason ?? !1,
			showNeverLoggedInHint: u ? n({
				state: u.state,
				lastLoginDate: u.lastLoginDate,
				isArchived: !1
			}) : !1
		} }).catch(() => void 0);
		if (!d) return;
		let { data: f } = await e.archive(this, [o], d.reason);
		f && (await i(this, f, "archive"), await a(this, [o], f[0]?.status === "Archived"));
	}
};
export { l as ArchivedUsersArchiveEntityAction, l as api };

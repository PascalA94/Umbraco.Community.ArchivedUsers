import { t as e } from "./archive-status.context-token-BNsNAZBd.js";
import { UmbConditionBase as t } from "@umbraco-cms/backoffice/extension-registry";
import { UMB_USER_WORKSPACE_CONTEXT as n } from "@umbraco-cms/backoffice/user";
// src/conditions/is-archived.condition.ts
var r = class extends t {
	constructor(t, r) {
		super(t, r), this.permitted = !1, this.consumeContext(n, (t) => {
			this.consumeContext(e, (e) => {
				!t || !e ? this.permitted = !1 : this.observe(t.unique, (t) => {
					t ? this.observe(e.observeIsArchived(t), (e) => this.permitted = e, "_archivedUsersStatus") : this.permitted = !1;
				}, "_archivedUsersUser");
			});
		});
	}
};
export { r as ArchivedUsersIsArchivedCondition, r as api };

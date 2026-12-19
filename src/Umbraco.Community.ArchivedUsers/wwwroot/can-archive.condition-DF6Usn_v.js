import { t as e } from "./archive-status.context-token-BNsNAZBd.js";
import { t } from "./predicates-ButY-AVv.js";
import { UmbConditionBase as n } from "@umbraco-cms/backoffice/extension-registry";
import { UMB_USER_WORKSPACE_CONTEXT as r } from "@umbraco-cms/backoffice/user";
import { UMB_CURRENT_USER_CONTEXT as i } from "@umbraco-cms/backoffice/current-user";
import { observeMultiple as a } from "@umbraco-cms/backoffice/observable-api";
// src/conditions/condition-inputs.ts
var o = (e, t) => e.toLowerCase() === t.toLowerCase();
function s(e, t, n, r, i) {
	return {
		isSelf: o(e.unique, t.unique),
		state: e.state,
		isArchived: n.isArchived,
		isStale: n.isStale,
		targetIsAdmin: e.userGroupUniques.some((e) => o(e, r)),
		targetIsSuperUser: o(e.unique, i),
		performerIsAdmin: t.isAdmin
	};
}
// src/conditions/can-archive.condition.ts
var c = class extends n {
	constructor(n, o) {
		super(n, o), this.permitted = !1, this.consumeContext(i, (n) => {
			this.consumeContext(r, (r) => {
				this.consumeContext(e, async (e) => {
					!n || !r || !e ? this.permitted = !1 : this.observe(a([
						n.unique,
						n.isAdmin,
						r.unique,
						r.state,
						r.userGroupUniques
					]), async ([n, r, i, o, c]) => {
						let l = await e.config();
						l ? !i || !n ? this.permitted = !1 : this.observe(a([
							e.observeIsLoaded(i),
							e.observeIsArchived(i),
							e.observeIsStale(i)
						]), ([e, a, u]) => {
							this.permitted = e && t(s({
								unique: i,
								state: o,
								userGroupUniques: c.map((e) => e.unique)
							}, {
								unique: n,
								isAdmin: r ?? !1
							}, {
								isArchived: a,
								isStale: u
							}, l.adminGroupId, l.superUserId));
						}, "_archivedUsersStatus") : this.permitted = !1;
					}, "_archivedUsersUser");
				});
			});
		});
	}
};
export { c as ArchivedUsersCanArchiveCondition, c as api };

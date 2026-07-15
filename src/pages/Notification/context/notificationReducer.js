const initialState = {
  all: [],
  approvals: [],
  helpdesk: [],
  applications: [],
  others: [],
  totalNotifications: 0,
  approvalsCount: 0,
  helpdeskCount: 0,
  applicationsCount: 0,
  othersCount: 0,
};

const normalizeType = (value) =>
  String(value || "")
    .trim()
    .toLowerCase();

const toCount = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const upsertWithIncrement = (list, notif) => {
  const index = list.findIndex(
    (item) => normalizeType(item.type) === normalizeType(notif.type),
  );

  if (index === -1) {
    return [...list, notif];
  }

  const next = [...list];
  next[index] = {
    ...next[index],
    count: toCount(next[index].count, 0) + toCount(notif.count, 1),
  };

  return next;
};

const resolveCategory = (type) => {
  const lowerType = normalizeType(type);

  if (lowerType.includes("lvobotwfh")) return "approvals";
  if (lowerType === "helpdesk") return "helpdesk";
  if (
    lowerType.includes("schedlv") ||
    lowerType.includes("applicant") ||
    lowerType === "coe"
  ) {
    return "applications";
  }

  return "others";
};

const notficationReducer = (state, action) => {
  switch (action.type) {
    case "ADD_NOTIFICATION": {
      const incomingNotif = action.payload?.notif || action.payload;

      const notif = {
        ...incomingNotif,
        type: incomingNotif?.type || "others",
        count: toCount(incomingNotif.count, 1),
      };

      const category = resolveCategory(notif.type);
      const newState = {
        ...state,
        all: upsertWithIncrement(state.all, notif),
      };

      if (category === "approvals") {
        newState.approvals = upsertWithIncrement(state.approvals, notif);
        newState.approvalsCount = state.approvalsCount + notif.count;
      } else if (category === "helpdesk") {
        newState.helpdesk = upsertWithIncrement(state.helpdesk, notif);
        newState.helpdeskCount = state.helpdeskCount + notif.count;
      } else if (category === "applications") {
        newState.applications = upsertWithIncrement(state.applications, notif);
        newState.applicationsCount = state.applicationsCount + notif.count;
      } else {
        newState.others = upsertWithIncrement(state.others, notif);
        newState.othersCount = state.othersCount + notif.count;
      }

      newState.totalNotifications =
        newState.approvalsCount +
        newState.helpdeskCount +
        newState.applicationsCount +
        newState.othersCount;

      return newState;
    }

    case "SET_COUNTS": {
      const newState = { ...state };

      const payload = Array.isArray(action.payload) ? action.payload : [];

      // Reset arrays and counts to prevent duplicates on re-dispatch
      newState.all = payload;
      newState.approvals = [];
      newState.helpdesk = [];
      newState.applications = [];
      newState.others = [];
      newState.approvalsCount = 0;
      newState.helpdeskCount = 0;
      newState.applicationsCount = 0;
      newState.othersCount = 0;

      payload.forEach((data) => {
        const count = Number(data.count) || 0;
        const category = resolveCategory(data.type);

        if (category === "approvals") {
          newState.approvals.push(data);
          newState.approvalsCount += count;
        }

        if (category === "helpdesk") {
          newState.helpdesk.push(data);
          newState.helpdeskCount += count;
        }

        if (category === "applications") {
          newState.applications.push(data);
          newState.applicationsCount += count;
        }

        if (category === "others") {
          console.log("Adding to others:", data);
          newState.others.push(data);
          newState.othersCount += count;
        }
      });

      // Calculate total from all categories
      newState.totalNotifications =
        newState.approvalsCount +
        newState.helpdeskCount +
        newState.applicationsCount +
        newState.othersCount;

      console.log("Updated notification state:", newState);
      return newState;
    }

    case "REMOVE_APPROVALS_NOTIFICATION": {
      const { count, notifType } = action.payload;
      const newState = { ...state };

      const notifTypeFull = `Lvobotwfh/${notifType}`;

      console.log(
        "Removing notification of type:",
        notifTypeFull,
        "count:",
        count,
      );

      // Map approvals to update the matching type's count immutably
      newState.approvals = newState.approvals
        .map((item) => {
          if (item.type === notifTypeFull) {
            const newCount = Math.max(0, item.count - count);
            return { ...item, count: newCount };
          }
          return item;
        })
        .filter((item) => item.count > 0);

      // Also update the 'all' array
      newState.all = newState.all
        .map((item) => {
          if (item.type === notifTypeFull) {
            const newCount = Math.max(0, item.count - count);
            return { ...item, count: newCount };
          }
          return item;
        })
        .filter((item) => item.count > 0);

      newState.totalNotifications = Math.max(
        0,
        newState.totalNotifications - count,
      );

      newState.approvalsCount = Math.max(0, newState.approvalsCount - count);

      console.log("Updated notification state after removal:", newState);
      return newState;
    }

    case "ADD_LVOBOTWFH_NOTIFICATION": {
      return notficationReducer(state, {
        type: "ADD_NOTIFICATION",
        payload: action.payload,
      });
    }

    // Remove from groups if they exist
    default:
      return state;
  }
};

export { initialState, notficationReducer };

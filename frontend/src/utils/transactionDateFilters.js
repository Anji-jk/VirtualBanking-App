/**
 * Utility to calculate ISO start and end dates based on a selected filter string.
 */
export const getDateRangeParams = (filterType, customStart = "", customEnd = "") => {
    const now = new Date();
    let start = null;
    let end = null;
  
    switch (filterType) {
      case "Today": {
        start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
        break;
      }
      case "Yesterday": {
        const yesterday = new Date(now);
        yesterday.setDate(now.getDate() - 1);
        start = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());
        end = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 23, 59, 59, 999);
        break;
      }
      case "ThisWeek": {
        const dayOfWeek = now.getDay(); // 0 is Sunday
        const diffToMonday = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
        start = new Date(now.setDate(diffToMonday));
        start.setHours(0, 0, 0, 0);
        end = new Date();
        break;
      }
      case "ThisMonth": {
        start = new Date(now.getFullYear(), now.getMonth(), 1);
        end = new Date();
        break;
      }
      case "Custom": {
        if (customStart) start = new Date(customStart);
        if (customEnd) {
          end = new Date(customEnd);
          end.setHours(23, 59, 59, 999);
        }
        break;
      }
      case "All":
      default:
        return { startDate: undefined, endDate: undefined };
    }
  
    return {
      startDate: start ? start.toISOString() : undefined,
      endDate: end ? end.toISOString() : undefined,
    };
  };
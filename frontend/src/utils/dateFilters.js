/**
 * Filters a date input string against preset ranges or a custom date range.
 */
export const isWithinRegistrationDate = (
    submittedDateInput,
    dateFilter,
    customStartDate = null,
    customEndDate = null
  ) => {
    if (!submittedDateInput) return false;
  
    const submittedDate = new Date(submittedDateInput);
    if (isNaN(submittedDate.getTime())) return false;
  
    if (!dateFilter || dateFilter === "All") return true;
  
    const now = new Date();
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      0,
      0,
      0,
      0
    );
    const endOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      23,
      59,
      59,
      999
    );
  
    switch (dateFilter) {
      case "Today":
        return submittedDate >= startOfToday && submittedDate <= endOfToday;
  
      case "Yesterday": {
        const startOfYesterday = new Date(startOfToday);
        startOfYesterday.setDate(startOfYesterday.getDate() - 1);
  
        const endOfYesterday = new Date(startOfYesterday);
        endOfYesterday.setHours(23, 59, 59, 999);
  
        return (
          submittedDate >= startOfYesterday && submittedDate <= endOfYesterday
        );
      }
  
      case "ThisWeek": {
        const startOfWeek = new Date(startOfToday);
        startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
        return submittedDate >= startOfWeek && submittedDate <= endOfToday;
      }
  
      case "ThisMonth": {
        const startOfMonth = new Date(
          now.getFullYear(),
          now.getMonth(),
          1,
          0,
          0,
          0,
          0
        );
        return submittedDate >= startOfMonth && submittedDate <= endOfToday;
      }
  
      case "Custom": {
        if (!customStartDate && !customEndDate) return true;
  
        const start = customStartDate ? new Date(customStartDate) : new Date(0);
        const end = customEndDate
          ? new Date(customEndDate)
          : new Date(8640000000000000);
  
        if (customStartDate) start.setHours(0, 0, 0, 0);
        if (customEndDate) end.setHours(23, 59, 59, 999);
  
        return submittedDate >= start && submittedDate <= end;
      }
  
      default:
        return true;
    }
  };
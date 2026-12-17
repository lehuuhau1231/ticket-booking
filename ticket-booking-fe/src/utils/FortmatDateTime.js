import { format } from "date-fns";

export const formatDateTime = (dateStr) => {
  if (!dateStr) return "Sắp diễn ra";
  try {
    return format(dateStr, "HH:mm dd/MM/yyyy");
  } catch {
    console.log("Error format datetime");
    return "Sắp diễn ra";
  }
};

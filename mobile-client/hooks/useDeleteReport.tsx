import ReportService from "@/services/report.service";
import { supabase } from "@/services/supabase";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Alert } from "react-native";

export default () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (reportId: string) => {
      return ReportService.deleteReport(reportId);
    },
    onSuccess: () => {
      supabase
        .channel("reports")
        .send({
          type: "broadcast",
          event: "report_deleted",
        });
      queryClient.invalidateQueries({
        queryKey: ["reports"],
      });
    },
    onError: (error) => {
      console.error("Error deleting report:", error);
      Alert.alert("Error", "No se pudo eliminar el reporte");
    },
  });
  return mutation;
};

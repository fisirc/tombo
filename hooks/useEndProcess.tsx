import ReportService from "@/services/report.service";
import { supabase } from "@/services/supabase";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Alert } from "react-native";

export default () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (reportId: string) => {
      return ReportService.endProcess(reportId);
    },
    onSuccess: () => {
      supabase
        .channel("reports")
        .send({
          type: "broadcast",
          event: "process_change",
        })
      queryClient.invalidateQueries({
        queryKey: ["reports"],
      });
    },
    onError: (error) => {
      console.error("Error ending process:", error);
      Alert.alert("Error", "No se pudo terminar el proceso");
    },
  });
  return mutation;
}

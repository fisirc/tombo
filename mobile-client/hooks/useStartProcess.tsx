import ReportService from "@/services/report.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Alert } from "react-native";

export default () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (reportId: string) => {
      return ReportService.startProcess(reportId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["reports"],
      });
    },
    onError: (error) => {
      console.error("Error starting process:", error);
      Alert.alert("Error", "No se pudo iniciar el proceso");
    },
  });
  return mutation;
}

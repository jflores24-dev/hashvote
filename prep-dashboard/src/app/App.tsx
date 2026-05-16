import { DashboardFiltersProvider } from "@/features/dashboard/model/dashboardFilters";
import { AppRouter } from "./router/AppRouter";

export const App = () => {
  return (
    <DashboardFiltersProvider>
      <AppRouter />
    </DashboardFiltersProvider>
  );
};
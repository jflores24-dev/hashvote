import { MainLayout } from "../../widgets/layout/MainLayout";
import { Dashboard } from "../../pages/Dashboard/Dashboard";

export const AppRouter = () => {
  return (
    <MainLayout>
      <Dashboard />
    </MainLayout>
  );
};
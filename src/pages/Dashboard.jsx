import DashboardView from "../components/dashboard/DashboardView.jsx";
import { pipelineStatuses, profile } from "../data/demo.js";
import applications from "../data/preview-applications.json";

const sampleCounts = [3, 4, 3, 1, 1];
const pipeline = pipelineStatuses.map((status, index) => ({
  ...status,
  count: sampleCounts[index],
}));

export default function Dashboard() {
  // Class exercise: fetch the JSON, handle request states, and calculate these totals from the response.
  return (
    <DashboardView
      profile={profile}
      applications={applications}
      pipeline={pipeline}
      companies={8}
      interviews={3}
    />
  );
}

import React from "react";
import { StaffRoleView, RoleOrderRow } from "@/components/StaffRoleView";

const DESIGNER_ROWS: RoleOrderRow[] = [
  {
    id: "#46789",
    date: "Feb, 22 2024",
    name: "David James",
    assignedTo: "Albion Rovers FC",
    status: "Pending",
  },
  {
    id: "#46790",
    date: "Feb, 24 2024",
    name: "David James",
    assignedTo: "Manchester United",
    status: "Processing",
  },
  {
    id: "#46791",
    date: "Feb, 26 2024",
    name: "David James",
    assignedTo: "Celtic FC",
    status: "Completed",
  },
];

export default function DesignerViewPage() {
  return (
    <StaffRoleView
      title="Designer View"
      variant="designer"
      profile={{
        name: "David James",
        email: "davidjames@gmail.com",
        phone: "+1 (415) 890-2314",
        address: "742 Market St, San Francisco",
      }}
      initialRows={DESIGNER_ROWS}
    />
  );
}

import React from "react";
import { StaffRoleView, RoleOrderRow } from "@/components/StaffRoleView";

const MANUFACTURER_ROWS: RoleOrderRow[] = [
  {
    id: "#46789",
    date: "Feb, 22 2024",
    name: "David James",
    status: "Pending",
  },
  {
    id: "#46792",
    date: "Feb, 25 2024",
    name: "David James",
    status: "Processing",
  },
  {
    id: "#46795",
    date: "Feb, 28 2024",
    name: "David James",
    status: "Completed",
  },
];

export default function ManufacturerViewPage() {
  return (
    <StaffRoleView
      title="Manufacture View"
      variant="manufacturer"
      profile={{
        name: "David James",
        email: "davidjames@gmail.com",
        phone: "+1 (415) 890-2314",
        address: "742 Market St, San Francisco",
        location: "California",
        type: "In House",
      }}
      initialRows={MANUFACTURER_ROWS}
    />
  );
}

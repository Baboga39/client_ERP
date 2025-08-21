import { format } from "date-fns";
import PermissionBadge from "../../components/auth/PermissionBadge";

export const getPermissionTableColumns = () => [
  {
    key: "id",
    header: "ID",
    accessor: "id",
    className: "text-center w-12",
    render: (value) => <span className="text-xs text-gray-500">{value}</span>,
  },
  {
    key: "permission",
    header: "Permission",
    accessor: "resource",
    render: (_, row) => <PermissionBadge permission={row} />,
  },
  {
    key: "updatedBy",
    header: "Updated By",
    accessor: "updatedBy",
    render: (value) =>
      value ? (
        <span className="text-sm text-gray-800">
          {value?.name || value?.email}
        </span>
      ) : (
        <span className="text-gray-400 italic text-sm">N/A</span>
      ),
  },
  {
    key: "createdAt",
    header: "Created At",
    accessor: "createdAt",
    filterType: "date-range",
    render: (value) =>
      value ? (
        <span className="text-xs text-gray-600 font-mono">
          {format(new Date(value), "yyyy-MM-dd HH:mm")}
        </span>
      ) : (
        "-"
      ),
  },
  {
    key: "updatedAt",
    header: "Updated At",
    accessor: "updatedAt",
    filterType: "date-range",
    render: (value) =>
      value ? (
        <span className="text-xs text-gray-600 font-mono">
          {format(new Date(value), "yyyy-MM-dd HH:mm")}
        </span>
      ) : (
        "-"
      ),
  },
];



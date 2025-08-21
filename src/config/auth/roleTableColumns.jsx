import { Shield } from "lucide-react";
import PermissionBadge from "../../components/auth/PermissionBadge";


export const getRoleTableColumns = ({ onPermissionClick }) => [
  {
    key: "id",
    header: "ID",
    className: "text-center w-16",
    filterType: "number",
    render: (value) => (
      <span className="inline-flex items-center justify-center w-8 h-8 bg-orange-100 text-orange-800 text-xs font-bold rounded-full">
        {value}
      </span>
    ),
  },
  {
    key: "name",
    header: "Role Name",
    filterType: "text",
    render: (value) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
          <Shield className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="font-semibold text-gray-900">{value}</div>
          <div className="text-xs text-gray-500">System Role</div>
        </div>
      </div>
    ),
  },
  {
    key: "description",
    header: "Description",
    filterType: "text",
    render: (desc) => (
      <span className="text-sm text-gray-700 truncate block max-w-[240px]">
        {desc || "—"}
      </span>
    ),
  },
  {
    key: "permissions",
    header: "Permissions",
    filterType: "text",
    render: (permissions, row) => (
      <div
        className="space-y-1 cursor-pointer group"
          onClick={(e) => {
        e.stopPropagation();        
        onPermissionClick(row);    
      }}
        title="Click to view all permissions"
      >
        {permissions.length > 0 ? (
          <>
            <div className="flex flex-wrap gap-1 max-w-md">
              {permissions.slice(0, 3).map((permission) => (
                <PermissionBadge key={permission.id} permission={permission} />
              ))}
            </div>
            {permissions.length > 3 && (
              <div className="text-xs text-gray-500 mt-1 group-hover:underline">
                +{permissions.length - 3} more
              </div>
            )}
          </>
        ) : (
          <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
            No permissions
          </span>
        )}
      </div>
    ),
  },
  {
    key: "permissionsCount",
    header: "Total Permissions",
    className: "text-center w-24",
    filterType: "number",
    render: (count) => (
      <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-800 text-sm font-bold rounded-full">
        {count}
      </span>
    ),
  },
];

export const getRoleExportColumns = () => [
  { key: "id", header: "ID" },
  { key: "name", header: "Role Name" },
  { key: "description", header: "Description" },
  { key: "permissions", header: "Permissions" },
  { key: "permissionsCount", header: "Total Permissions" },
];
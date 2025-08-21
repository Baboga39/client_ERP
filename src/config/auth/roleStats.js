import { Shield, Settings, UserCheck, Users } from "lucide-react";

export const getRoleStats = (roles = []) => {
  const totalPermissions = roles.reduce((sum, r) => sum + r.permissions.length, 0);
  const activeRoles = roles.filter((r) => r.permissions.length > 0).length;
  const avgPermissions = roles.length > 0 ? Math.round(totalPermissions / roles.length) : 0;

  return [
    {
      icon: Shield,
      title: "Total Roles",
      value: roles.length,
      subtitle: "System roles",
      color: "blue",
    },
    {
      icon: Settings,
      title: "Total Permissions",
      value: totalPermissions,
      subtitle: "Across all roles",
      color: "green",
    },
    {
      icon: UserCheck,
      title: "Active Roles",
      value: activeRoles,
      subtitle: "With permissions",
      color: "orange",
    },
    {
      icon: Users,
      title: "Avg Permissions",
      value: avgPermissions,
      subtitle: "Per role",
      color: "purple",
    },
  ];
};

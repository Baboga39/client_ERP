  // config/auth/permissionFormFields.js

  import { format } from "date-fns";

  export const permissionFormFields = [
    {
      name: "resource",
      label: "Resource",
      type: "text",
      required: true,
    },
    {
      name: "action",
      label: "Action",
      type: "text",
      required: true,
    },
    {
      name: "updatedBy",
      label: "Updated By",
      type: "text",
      readOnly: true, 
      readOnlyRender: (value) =>
      value?.name ? `${value.name} (${value.email})` : "N/A",
    },
    {
    name: "createdAt",
    label: "Created At",
    type: "datetime-local",
    readOnly: true,
    render: (value) =>
      value ? format(new Date(value), "yyyy-MM-dd HH:mm") : "N/A",
  },
  {
    name: "updatedAt",
    label: "Updated At",
    type: "datetime-local",
    readOnly: true,
    render: (value) =>
      value ? format(new Date(value), "yyyy-MM-dd HH:mm") : "N/A",
  }
  ];

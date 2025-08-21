// PageHeader.jsx (compact++ - icon-only on xs, tiny paddings)
"use client";
import { Plus } from "lucide-react";

const PageHeader = ({
  title,
  subtitle,
  icon: Icon,
  onAddNew,
  addButtonText = "Add",
  showAddButton = true,
  actionButtons,
  size = "compact", // default compact
}) => {
  const isCompact = size === "compact";

  const btnBase = isCompact
  ? "inline-flex items-center justify-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium shadow-sm transition focus:outline-none focus:ring-1 focus:ring-orange-200"
  : "inline-flex items-center gap-1 px-2 py-1 rounded text-xs"; 

const iconSize = isCompact ? 10 : 12;
  return (
    <div className={isCompact ? "mb-2" : "mb-6"}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className={isCompact ? "w-8 h-8 rounded-md flex items-center justify-center text-white bg-orange-500" : "w-10 h-10 rounded-lg flex items-center justify-center text-white bg-orange-500"}>
              <Icon className={isCompact ? "w-3 h-3" : "w-4 h-4"} />
            </div>
          )}
          <div>
            <h1 className={isCompact ? "text-sm font-semibold" : "text-2xl font-bold"}>{title}</h1>
            {subtitle && <p className={isCompact ? "text-xs text-gray-600 mt-0.5" : "text-sm text-gray-600 mt-1"}>{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Example: compact quick actions group */}
          {actionButtons ? actionButtons : (
            <>
              {/* small icon-only button on xs, icon+label on sm+ */}
              {showAddButton && onAddNew && (
                <button
                  onClick={onAddNew}
                  aria-label={addButtonText}
                  className={`${btnBase} bg-orange-500 text-white hover:bg-orange-600`}
                  title={addButtonText}
                >
                  <Plus size={iconSize} />
                  <span className="ml-1 hidden sm:inline">{addButtonText}</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageHeader;

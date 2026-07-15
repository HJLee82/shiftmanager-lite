import { loadSettings } from "@/lib/settingsStore";

type Props = {
  employeeName: string;
  type: "morning" | "night";
  roleId?: string;
  isTrainee?: boolean;
  startTime?: string;
  isEditing?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
};

export default function ShiftCard({ employeeName, type, roleId, isTrainee, startTime, isEditing, onEdit, onDelete }: Props) {
  const isMorning = type === "morning";
  const firstName = employeeName.split(" ")[0];
  const settings = loadSettings();
  const role = settings.roles.find((r) => r.id === roleId);

  return (
    <div className={`rounded-lg px-3 py-2 space-y-0.5 ${
      isMorning ? "bg-blue-50" : "bg-purple-50"
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 flex-1">
          <p className={`text-sm font-semibold ${isMorning ? "text-blue-700" : "text-purple-700"}`}>
            {firstName}
          </p>
          {role && (
            <span className={`w-4 h-4 rounded-full text-white flex items-center justify-center text-xs font-bold flex-shrink-0 ${
              isMorning ? "bg-blue-400" : "bg-purple-400"
            }`}>
              {role.name.charAt(0).toUpperCase()}
            </span>
          )}
          {isTrainee && (
            <span className="text-xs bg-yellow-100 text-yellow-600 rounded-full px-1.5 py-0.5 font-medium">
              T
            </span>
          )}
          {startTime && !isEditing && (
            <span className={`text-xs flex-shrink-0 ${isMorning ? "text-blue-400" : "text-purple-400"}`}>
              {startTime}
            </span>
          )}
        </div>
        {isEditing && (onEdit || onDelete) && (
          <div className="flex gap-1 ml-1 flex-shrink-0">
            {onEdit && (
              <button onClick={onEdit} className="text-xs text-gray-400 hover:text-blue-500 px-1">✏️</button>
            )}
            {onDelete && (
              <button onClick={onDelete} className="text-xs text-gray-400 hover:text-red-500 px-1">🗑️</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
type Props = {
  name: string;
  isTrainee: boolean;
  isEditing: boolean;
  onNameChange?: (value: string) => void;
  onTraineeChange?: (value: boolean) => void;
};

export default function EmployeeForm({
  name,
  isTrainee,
  isEditing,
  onNameChange,
  onTraineeChange,
}: Props) {
  return (
    <div className="space-y-3 flex-1">
      <div>
        <label className="block text-sm font-medium text-gray-500 mb-1">
          Name
        </label>
        {isEditing ? (
          <input
            type="text"
            value={name}
            onChange={(e) => onNameChange?.(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        ) : (
          <p className="text-gray-800 font-medium">{name}</p>
        )}
      </div>

      <div>
        {isEditing ? (
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={isTrainee}
              onChange={(e) => onTraineeChange?.(e.target.checked)}
              className="h-6 w-6 cursor-pointer accent-yellow-500"
            />
            <span className="text-base font-medium text-gray-700">
              Trainee
            </span>
          </label>
        ) : (
          isTrainee && (
            <span className="text-sm text-yellow-500 font-medium">
              Trainee
            </span>
          )
        )}
      </div>
    </div>
  );
}
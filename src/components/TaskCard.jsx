export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="border rounded p-4 shadow bg-white">
      <h3 className="font-semibold text-lg">{task.title}</h3>
      <p className="text-sm text-gray-600">{task.description}</p>

      <div className="flex justify-between mt-3">
        <span
          className={`text-xs px-2 py-1 rounded ${
            task.status === "done"
              ? "bg-green-200 text-green-700"
              : "bg-yellow-200 text-yellow-700"
          }`}
        >
          {task.status}
        </span>

        <div className="space-x-2">
          <button
            onClick={onEdit}
            className="text-blue-600 text-sm"
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className="text-red-600 text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

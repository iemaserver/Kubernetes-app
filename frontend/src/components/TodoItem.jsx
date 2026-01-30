import { FiTrash2, FiCalendar } from 'react-icons/fi';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  const priorityColors = {
    low: 'bg-green-100 text-green-800 border-green-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    high: 'bg-red-100 text-red-800 border-red-300'
  };

  const priorityBorder = {
    low: 'border-l-green-500',
    medium: 'border-l-yellow-500',
    high: 'border-l-red-500'
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-md p-4 border-l-4 ${priorityBorder[todo.priority]} transition hover:shadow-lg ${
        todo.completed ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo._id, !todo.completed)}
          className="mt-1 w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
        />

        <div className="flex-1">
          <h3
            className={`text-lg font-semibold text-gray-800 mb-1 ${
              todo.completed ? 'line-through text-gray-500' : ''
            }`}
          >
            {todo.title}
          </h3>

          {todo.description && (
            <p className="text-gray-600 text-sm mb-2">{todo.description}</p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                priorityColors[todo.priority]
              }`}
            >
              {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
            </span>

            {todo.dueDate && (
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <FiCalendar className="text-gray-500" />
                <span>{formatDate(todo.dueDate)}</span>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={() => onDelete(todo._id)}
          className="text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition"
          aria-label="Delete todo"
        >
          <FiTrash2 className="text-xl" />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;

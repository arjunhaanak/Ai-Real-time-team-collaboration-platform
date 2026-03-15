import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { 
  Plus, 
  MoreHorizontal, 
  Calendar, 
  MessageSquare, 
  Paperclip,
  Clock
} from "lucide-react";
import { motion } from "framer-motion";

const initialData = {
  tasks: {
    "task-1": { id: "task-1", title: "Setup Project", description: "Initialize backend and frontend", status: "TODO", priority: "High", date: "Mar 20" },
    "task-2": { id: "task-2", title: "Design System", description: "Create color palette and components", status: "TODO", priority: "Medium", date: "Mar 22" },
    "task-3": { id: "task-3", title: "Auth Flow", description: "Implement JWT login/signup", status: "IN_PROGRESS", priority: "High", date: "Mar 21" },
    "task-4": { id: "task-4", title: "Sidebar UI", description: "Build workspace navigation", status: "DONE", priority: "Low", date: "Mar 18" },
  },
  columns: {
    "TODO": { id: "TODO", title: "To Do", taskIds: ["task-1", "task-2"] },
    "IN_PROGRESS": { id: "IN_PROGRESS", title: "In Progress", taskIds: ["task-3"] },
    "REVIEW": { id: "REVIEW", title: "Review", taskIds: [] },
    "DONE": { id: "DONE", title: "Done", taskIds: ["task-4"] },
  },
  columnOrder: ["TODO", "IN_PROGRESS", "REVIEW", "DONE"],
};

const KanbanBoard = () => {
  const [data, setData] = useState(initialData);

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const start = data.columns[source.droppableId];
    const finish = data.columns[destination.droppableId];

    if (start === finish) {
      const newTaskIds = Array.from(start.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);

      const newColumn = { ...start, taskIds: newTaskIds };
      setData({ ...data, columns: { ...data.columns, [newColumn.id]: newColumn } });
      return;
    }

    // Moving from one list to another
    const startTaskIds = Array.from(start.taskIds);
    startTaskIds.splice(source.index, 1);
    const newStart = { ...start, taskIds: startTaskIds };

    const finishTaskIds = Array.from(finish.taskIds);
    finishTaskIds.splice(destination.index, 0, draggableId);
    const newFinish = { ...finish, taskIds: finishTaskIds };

    setData({
      ...data,
      columns: {
        ...data.columns,
        [newStart.id]: newStart,
        [newFinish.id]: newFinish,
      },
      tasks: {
        ...data.tasks,
        [draggableId]: { ...data.tasks[draggableId], status: destination.droppableId }
      }
    });
  };

  return (
    <div className="flex-1 overflow-hidden flex flex-col p-6">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-dark-100">Task Board</h1>
          <p className="text-dark-500 text-sm">Manage your team tasks and workflow</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          New Task
        </button>
      </header>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6 h-full overflow-x-auto pb-4">
          {data.columnOrder.map((columnId) => {
            const column = data.columns[columnId];
            const tasks = column.taskIds.map((taskId) => data.tasks[taskId]);

            return (
              <div key={column.id} className="w-80 flex-shrink-0 flex flex-col">
                <div className="flex items-center justify-between mb-4 px-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-dark-200">{column.title}</h3>
                    <span className="bg-dark-800 text-dark-400 text-[10px] px-2 py-0.5 rounded-full">
                      {tasks.length}
                    </span>
                  </div>
                  <button className="text-dark-500 hover:text-dark-200"><MoreHorizontal size={18} /></button>
                </div>

                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={`flex-1 rounded-2xl transition-colors duration-200 p-2 ${
                        snapshot.isDraggingOver ? "bg-dark-900/40" : "bg-transparent"
                      }`}
                    >
                      {tasks.map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`mb-3 last:mb-0 transition-transform ${snapshot.isDragging ? "z-50" : ""}`}
                            >
                              <div className={`glass-card p-4 space-y-3 cursor-grab active:cursor-grabbing border-dark-800/40 hover:border-primary-500/30 transition-all ${
                                snapshot.isDragging ? "shadow-2xl shadow-primary-900/40 border-primary-500/50" : ""
                              }`}>
                                <div className="flex justify-between items-start">
                                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                                    task.priority === 'High' ? 'bg-red-500/10 text-red-400' :
                                    task.priority === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                                    'bg-green-500/10 text-green-400'
                                  }`}>
                                    {task.priority}
                                  </span>
                                  <button className="text-dark-500 group-hover:text-dark-300"><MoreHorizontal size={14} /></button>
                                </div>
                                <h4 className="font-medium text-dark-100 text-sm">{task.title}</h4>
                                <p className="text-xs text-dark-500 line-clamp-2">{task.description}</p>
                                
                                <div className="pt-3 border-t border-dark-800/50 flex items-center justify-between">
                                  <div className="flex items-center gap-3 text-dark-500 text-[10px]">
                                    <div className="flex items-center gap-1"><MessageSquare size={12} /> 2</div>
                                    <div className="flex items-center gap-1"><Paperclip size={12} /> 1</div>
                                  </div>
                                  <div className="flex items-center gap-1 text-dark-400 text-[10px]">
                                    <Clock size={12} />
                                    {task.date}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
};

export default KanbanBoard;

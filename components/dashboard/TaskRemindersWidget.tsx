import React, { useState, useEffect } from 'react';
import { TaskIcon, TrashIcon } from '../../constants';
import type { Task } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

// Mock API call
const fetchTasks = (t: any): Promise<Task[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                { id: '1', text: t.tasks.mock.task1, dueDate: t.tasks.mock.due1, completed: false },
                { id: '2', text: t.tasks.mock.task2, dueDate: t.tasks.mock.due2, completed: false },
                { id: '3', text: t.tasks.mock.task3, dueDate: t.tasks.mock.due1, completed: true },
                { id: '4', text: t.tasks.mock.task4, dueDate: t.tasks.mock.due1, completed: false },
                { id: '5', text: t.tasks.mock.task5, dueDate: t.tasks.mock.due3, completed: false },
                { id: '6', text: t.tasks.mock.task6, dueDate: t.tasks.mock.due4, completed: true },
            ]);
        }, 800);
    });
};

const TaskRemindersWidget: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { t } = useLanguage();

    useEffect(() => {
        const loadTasks = async () => {
            try {
                setLoading(true);
                const initialTasks = await fetchTasks(t);
                setTasks(initialTasks);
            } catch (err) {
                setError(t.tasks.error);
            } finally {
                setLoading(false);
            }
        };
        loadTasks();
    }, [t]);

    const handleToggleTask = (taskId: string) => {
        setTasks(tasks.map(task =>
            task.id === taskId ? { ...task, completed: !task.completed } : task
        ));
    };

    const handleDeleteTask = (taskId: string) => {
        setTasks(tasks.filter(task => task.id !== taskId));
    };

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (newTask.trim() === '') return;
        const newTaskObject: Task = {
            id: Date.now().toString(),
            text: newTask,
            dueDate: t.tasks.mock.due1, // Today
            completed: false,
        };
        setTasks([newTaskObject, ...tasks]);
        setNewTask('');
    };
    
    const renderContent = () => {
        if (loading) return <p className="text-gray-400 text-center flex-grow flex items-center justify-center">{t.tasks.loading}</p>;
        if (error) return <p className="text-red-400 text-center flex-grow flex items-center justify-center">{error}</p>;
        
        return (
            <ul className="space-y-3 flex-grow overflow-y-auto pr-2 -mr-4 max-h-[280px]">
                {tasks.map(task => (
                    <li key={task.id} className="group flex items-center bg-gray-900/50 p-3 rounded-lg transition-colors hover:bg-gray-700/50">
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => handleToggleTask(task.id)}
                            className="h-6 w-6 rounded-md bg-gray-600 border-gray-500 text-brand-green focus:ring-brand-green cursor-pointer flex-shrink-0"
                            aria-label={`${task.completed ? t.tasks.markIncomplete : t.tasks.markComplete}: ${task.text}`}
                        />
                        <div className="ml-4 flex-grow">
                            <p className={`text-white ${task.completed ? 'line-through text-gray-500' : ''}`}>{task.text}</p>
                            <p className={`text-xs ${task.completed ? 'text-gray-600' : 'text-brand-yellow'}`}>{task.dueDate}</p>
                        </div>
                        <button 
                            onClick={() => handleDeleteTask(task.id)}
                            className="ml-2 text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 flex-shrink-0 p-1"
                            aria-label={`${t.tasks.delete}: ${task.text}`}
                        >
                            {TrashIcon}
                        </button>
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg h-full flex flex-col border border-gray-800 hover:border-gray-700 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-4 text-white flex items-center">
                <div className="text-brand-yellow mr-3">{TaskIcon}</div>
                {t.tasks.title}
            </h2>
            {renderContent()}
            <form onSubmit={handleAddTask} className="mt-4 flex gap-2">
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder={t.tasks.placeholder}
                    className="flex-1 px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-yellow transition-shadow"
                />
                <button type="submit" className="bg-brand-green hover:bg-brand-green-light text-white font-bold px-4 rounded-lg text-2xl transition-transform hover:scale-105">+</button>
            </form>
        </div>
    );
};

export default TaskRemindersWidget;
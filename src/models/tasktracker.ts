import { useState, useEffect } from 'react';

export type TaskPriority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'Cần làm' | 'Đang làm' | 'Hoàn thành';

export interface Task {
    id: string;
    name: string;
    description: string;
    deadline: string; // ISO String
    priority: TaskPriority;
    tags: string[];
    status: TaskStatus;
}

const STORAGE_KEY = 'task-tracker-data';

export default function useTaskTracker() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setTasks(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to parse tasks from localStorage', e);
            }
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        }
    }, [tasks, isLoaded]);

    const addTask = (task: Omit<Task, 'id'>) => {
        const newTask: Task = {
            ...task,
            id: Math.random().toString(36).substr(2, 9),
        };
        setTasks((prev) => [...prev, newTask]);
    };

    const updateTask = (id: string, newValues: Partial<Omit<Task, 'id'>>) => {
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...newValues } : t)));
    };

    const removeTask = (id: string) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    };

    const updateTaskStatus = (id: string, status: TaskStatus) => {
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    };

    const reorderTasks = (newTasks: Task[]) => {
        setTasks(newTasks);
    };

    return {
        tasks,
        isLoaded,
        addTask,
        updateTask,
        removeTask,
        updateTaskStatus,
        reorderTasks,
        setTasks,
    };
}

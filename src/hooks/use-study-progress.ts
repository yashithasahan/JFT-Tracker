"use client";

import { useState, useEffect, useCallback, useMemo } from 'react';
import { studyPlan as defaultStudyPlan } from '@/lib/study-plan';
import type { StudyDay, StudyPlan, Task, TaskCategory } from '@/lib/types';

const PROGRESS_STORAGE_KEY = 'jft-basic-tracker-progress';
const PLAN_STORAGE_KEY = 'jft-basic-tracker-plan';

export const useStudyProgress = () => {
    const [checkedTasks, setCheckedTasks] = useState<Set<string>>(new Set());
    const [studyPlan, setStudyPlan] = useState<StudyPlan>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        try {
            const storedProgress = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
            if (storedProgress) {
                setCheckedTasks(new Set(JSON.parse(storedProgress)));
            }

            const storedPlan = window.localStorage.getItem(PLAN_STORAGE_KEY);
            if (storedPlan) {
                setStudyPlan(JSON.parse(storedPlan));
            } else {
                setStudyPlan(defaultStudyPlan);
            }
        } catch (error) {
            console.error("Failed to load data from local storage", error);
            setStudyPlan(defaultStudyPlan);
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if(isLoaded){
            try {
                window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(Array.from(checkedTasks)));
                window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(studyPlan));
            } catch (error) {
                console.error("Failed to save progress to local storage", error);
            }
        }
    }, [checkedTasks, studyPlan, isLoaded]);

    const handleToggleTask = useCallback((taskId: string) => {
        setCheckedTasks(prev => {
            const newCheckedTasks = new Set(prev);
            if (newCheckedTasks.has(taskId)) {
                newCheckedTasks.delete(taskId);
            } else {
                newCheckedTasks.add(taskId);
            }
            return newCheckedTasks;
        });
    }, []);
    
    const updateStudyPlan = (newPlan: StudyPlan) => {
        // Ensure checked state is preserved for deleted tasks
        const allTaskIds = new Set(newPlan.flatMap(day => day.tasks.map(task => task.id)));
        setCheckedTasks(prev => {
            const newChecked = new Set(prev);
            for (const id of newChecked) {
                if (!allTaskIds.has(id)) {
                    newChecked.delete(id);
                }
            }
            return newChecked;
        });
        setStudyPlan(newPlan);
    }
    
    const addTask = useCallback((date: string, description: string, category: TaskCategory) => {
        const newPlan = studyPlan.map(day => {
            if (day.date === date) {
                const dayNumber = day.dayNumber;
                const newTaskId = `day${dayNumber}-task${Date.now()}`;
                const newTask: Task = { id: newTaskId, description, category };
                return { ...day, tasks: [...day.tasks, newTask] };
            }
            return day;
        });
        setStudyPlan(newPlan);
    }, [studyPlan]);

    const updateTask = useCallback((date: string, updatedTask: Task) => {
        const newPlan = studyPlan.map(day => {
            if (day.date === date) {
                const updatedTasks = day.tasks.map(task => task.id === updatedTask.id ? updatedTask : task);
                return { ...day, tasks: updatedTasks };
            }
            return day;
        });
        setStudyPlan(newPlan);
    }, [studyPlan]);
    
    const deleteTask = useCallback((date: string, taskId: string) => {
        const newPlan = studyPlan.map(day => {
            if (day.date === date) {
                const filteredTasks = day.tasks.filter(task => task.id !== taskId);
                return { ...day, tasks: filteredTasks };
            }
            return day;
        });
        updateStudyPlan(newPlan);
    }, [studyPlan]);


    const totalTasks = useMemo(() => {
        return studyPlan.reduce((acc, day) => acc + day.tasks.length, 0);
    }, [studyPlan]);
    
    const progress = useMemo(() => {
        if (totalTasks === 0 || !isLoaded) return 0;
        return (checkedTasks.size / totalTasks) * 100;
    }, [checkedTasks, totalTasks, isLoaded]);
    
    const completedTasks = useMemo(() => checkedTasks.size, [checkedTasks]);

    const weeks = useMemo(() => {
        if (!studyPlan || studyPlan.length === 0) return [];
        const result: StudyPlan[] = [];
        for (let i = 0; i < studyPlan.length; i += 7) {
            result.push(studyPlan.slice(i, i + 7));
        }
        return result;
    }, [studyPlan]);


    return {
        weeks,
        checkedTasks,
        handleToggleTask,
        progress,
        isLoaded,
        totalTasks,
        completedTasks,
        studyPlan,
        addTask,
        updateTask,
        deleteTask,
    };
};

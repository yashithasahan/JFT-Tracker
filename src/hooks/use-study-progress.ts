"use client";

import { useState, useEffect, useCallback, useMemo } from 'react';
import { studyPlan, totalTasks } from '@/lib/study-plan';
import type { StudyPlan } from '@/lib/types';

const LOCAL_STORAGE_KEY = 'jft-basic-tracker-progress';

export const useStudyProgress = () => {
    const [checkedTasks, setCheckedTasks] = useState<Set<string>>(new Set());
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        try {
            const storedProgress = window.localStorage.getItem(LOCAL_STORAGE_KEY);
            if (storedProgress) {
                setCheckedTasks(new Set(JSON.parse(storedProgress)));
            }
        } catch (error) {
            console.error("Failed to load progress from local storage", error);
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if(isLoaded){
            try {
                window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(Array.from(checkedTasks)));
            } catch (error) {
                console.error("Failed to save progress to local storage", error);
            }
        }
    }, [checkedTasks, isLoaded]);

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

    const progress = useMemo(() => {
        if (totalTasks === 0 || !isLoaded) return 0;
        return (checkedTasks.size / totalTasks) * 100;
    }, [checkedTasks, isLoaded]);
    
    const completedTasks = useMemo(() => checkedTasks.size, [checkedTasks]);

    const weeks = useMemo(() => {
        const result: StudyPlan[] = [];
        for (let i = 0; i < studyPlan.length; i += 7) {
            result.push(studyPlan.slice(i, i + 7));
        }
        return result;
    }, []);


    return {
        weeks,
        checkedTasks,
        handleToggleTask,
        progress,
        isLoaded,
        totalTasks,
        completedTasks,
        studyPlan
    };
};

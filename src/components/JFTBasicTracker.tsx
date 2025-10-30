"use client";

import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { useStudyProgress } from '@/hooks/use-study-progress';
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { Skeleton } from './ui/skeleton';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { BookOpenText, ClipboardList, Headphones, PenSquare, FileText, ShieldCheck } from 'lucide-react';
import type { Task, TaskCategory, StudyDay } from '@/lib/types';

const categoryIcons: Record<TaskCategory, React.ReactNode> = {
    drill: <ClipboardList className="size-4 text-muted-foreground" />,
    listening: <Headphones className="size-4 text-muted-foreground" />,
    grammar: <BookOpenText className="size-4 text-muted-foreground" />,
    reading: <FileText className="size-4 text-muted-foreground" />,
    practice: <PenSquare className="size-4 text-muted-foreground" />,
    review: <ShieldCheck className="size-4 text-muted-foreground" />,
};

const TaskItem = ({ task, isChecked, onToggle }: { task: Task; isChecked: boolean; onToggle: (id: string) => void }) => {
    return (
        <div className="flex items-center space-x-3 group py-2 transition-colors rounded-md">
            {categoryIcons[task.category]}
            <Checkbox
                id={task.id}
                checked={isChecked}
                onCheckedChange={() => onToggle(task.id)}
                aria-labelledby={`${task.id}-label`}
                className="transition-transform duration-300 ease-out group-hover:scale-110"
            />
            <Label
                id={`${task.id}-label`}
                htmlFor={task.id}
                className={`flex-1 text-sm ${isChecked ? 'text-muted-foreground line-through' : 'text-foreground'} cursor-pointer`}
            >
                {task.description}
            </Label>
        </div>
    );
};

const DailyTaskCard = ({ day, isToday, isChecked, handleToggleTask }: { day: StudyDay; isToday: boolean; isChecked: (id: string) => boolean; handleToggleTask: (id: string) => void }) => {
    const allTasksCompleted = day.tasks.every(task => isChecked(task.id));

    return (
        <Card className={`transition-all duration-300 ${isToday ? 'border-primary shadow-lg shadow-primary/20' : ''} ${allTasksCompleted ? 'bg-muted/50' : ''}`}>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="text-lg font-headline">{format(new Date(day.date.replace(/-/g, '/')), 'MMM d')}</CardTitle>
                    {isToday && <Badge variant="default" className="bg-primary hover:bg-primary/90">Today</Badge>}
                </div>
                <CardDescription>{day.dayOfWeek}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    {day.tasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            isChecked={isChecked(task.id)}
                            onToggle={handleToggleTask}
                        />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export default function JFTBasicTracker() {
    const { weeks, checkedTasks, handleToggleTask, progress, isLoaded, totalTasks, completedTasks, studyPlan } = useStudyProgress();
    const [today, setToday] = useState('');
    const [currentWeek, setCurrentWeek] = useState<string | undefined>(undefined);

    useEffect(() => {
        const todayDateStr = format(new Date(), 'yyyy-MM-dd');
        setToday(todayDateStr);

        const todayIndex = studyPlan.findIndex(day => day.date === todayDateStr);
        if (todayIndex !== -1) {
            const weekIndex = Math.floor(todayIndex / 7);
            setCurrentWeek(`week-${weekIndex}`);
        } else {
             // If today is past the plan, open the last week. Before, open the first.
            if(new Date() > new Date(studyPlan[studyPlan.length - 1].date)) {
                setCurrentWeek(`week-${weeks.length - 1}`);
            } else {
                setCurrentWeek('week-0');
            }
        }
    }, [studyPlan, weeks.length]);

    const isChecked = (taskId: string) => checkedTasks.has(taskId);

    return (
        <div className="container mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">
            <header className="text-center mb-8">
                <h1 className="text-4xl font-bold font-headline text-primary">JFT Basic Tracker</h1>
                <p className="text-muted-foreground mt-2">Your 8-week personalized study plan for the Irodori series.</p>
            </header>

            <Card className="mb-8 p-6 shadow-md">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold">Overall Progress</h2>
                    {isLoaded ? (
                         <span className="text-lg font-bold text-primary">{`${completedTasks} / ${totalTasks}`}</span>
                    ) : (
                        <Skeleton className="h-6 w-20" />
                    )}
                </div>
                {isLoaded ? (
                    <Progress value={progress} className="w-full h-3 transition-all duration-500" />
                ) : (
                    <Skeleton className="h-3 w-full" />
                )}
                 <p className="text-sm text-muted-foreground mt-2 text-right">{isLoaded ? `${Math.round(progress)}% complete` : 'Loading...'}</p>
            </Card>

            {isLoaded && currentWeek ? (
                <Accordion type="single" collapsible defaultValue={currentWeek} className="w-full space-y-4">
                    {weeks.map((week, index) => (
                        <AccordionItem value={`week-${index}`} key={index} className="border-b-0">
                             <AccordionTrigger className="text-xl font-headline bg-card rounded-lg px-6 py-4 shadow-sm hover:no-underline hover:bg-accent/10 transition-colors data-[state=open]:bg-accent/20 data-[state=open]:rounded-b-none">
                                Week {index + 1}
                            </AccordionTrigger>
                            <AccordionContent className="p-2 md:p-4 bg-card rounded-b-lg">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {week.map(day => (
                                        <DailyTaskCard
                                            key={day.date}
                                            day={day}
                                            isToday={day.date === today}
                                            isChecked={isChecked}
                                            handleToggleTask={handleToggleTask}
                                        />
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            ) : (
                 <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <Skeleton key={i} className="h-16 w-full rounded-lg" />
                    ))}
                </div>
            )}
        </div>
    );
}

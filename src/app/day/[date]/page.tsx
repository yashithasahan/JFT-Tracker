'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { format, parseISO } from 'date-fns';
import type { StudyDay, Task, TaskCategory } from '@/lib/types';
import { useStudyProgress } from '@/hooks/use-study-progress';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Bell, BookOpenText, ClipboardList, Headphones, PenSquare, FileText, ShieldCheck, PlusCircle, Trash2, Edit } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const categoryIcons: Record<TaskCategory, React.ReactNode> = {
    drill: <ClipboardList className="size-5 text-muted-foreground" />,
    listening: <Headphones className="size-5 text-muted-foreground" />,
    grammar: <BookOpenText className="size-5 text-muted-foreground" />,
    reading: <FileText className="size-5 text-muted-foreground" />,
    practice: <PenSquare className="size-5 text-muted-foreground" />,
    review: <ShieldCheck className="size-5 text-muted-foreground" />,
};
const taskCategories: TaskCategory[] = ['drill', 'listening', 'grammar', 'reading', 'practice', 'review'];


const TaskItem = ({ task, isChecked, onToggle, onEdit, onDelete }: { task: Task; isChecked: boolean; onToggle: (id: string) => void; onEdit: (task: Task) => void; onDelete: (id: string) => void; }) => {
    return (
        <div className="flex items-center space-x-4 group py-3 px-4 transition-colors rounded-lg hover:bg-muted/50">
            <div className="flex-shrink-0">{categoryIcons[task.category]}</div>
            <div className="flex-1">
                <Label
                    htmlFor={task.id}
                    className={`text-base ${isChecked ? 'text-muted-foreground line-through' : 'text-foreground'} cursor-pointer`}
                >
                    {task.description}
                </Label>
            </div>
             <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon" className="size-8" onClick={() => onEdit(task)}>
                    <Edit className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" className="size-8" onClick={() => onDelete(task.id)}>
                    <Trash2 className="size-4" />
                </Button>
            </div>
            <Checkbox
                id={task.id}
                checked={isChecked}
                onCheckedChange={() => onToggle(task.id)}
                className="size-5 transition-transform duration-300 ease-out group-hover:scale-110"
            />
        </div>
    );
};


const ScheduleTimeline = () => {
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const workStart = 4;
    const workEnd = 13;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Daily Schedule</CardTitle>
                <CardDescription>Your work hours are 4 AM to 1 PM. Plan your study time accordingly.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex w-full h-10 rounded-lg overflow-hidden border">
                    {hours.map(hour => {
                        const isWorkTime = hour >= workStart && hour < workEnd;
                        return (
                            <div key={hour} className={`flex-1 h-full flex items-center justify-center relative ${isWorkTime ? 'bg-secondary' : 'bg-primary/20'}`}>
                               <span className="text-xs text-muted-foreground absolute opacity-50">{hour % 6 === 0 ? `${hour}:00` : ''}</span>
                            </div>
                        )
                    })}
                </div>
                 <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                    <span>Study Time</span>
                    <span className="font-semibold">Work Time (4am - 1pm)</span>
                    <span>Study Time</span>
                </div>
            </CardContent>
        </Card>
    );
}

const TaskDialog = ({ isOpen, onOpenChange, onSave, task }: { isOpen: boolean; onOpenChange: (open: boolean) => void; onSave: (description: string, category: TaskCategory) => void; task: Task | null }) => {
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState<TaskCategory>('practice');

    useEffect(() => {
        if (task) {
            setDescription(task.description);
            setCategory(task.category);
        } else {
            setDescription('');
            setCategory('practice');
        }
    }, [task]);

    const handleSave = () => {
        if (description && category) {
            onSave(description, category);
            onOpenChange(false);
        }
    };
    
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{task ? 'Edit Task' : 'Add a new task'}</DialogTitle>
                    <DialogDescription>
                        {task ? 'Update the details for your task.' : 'Add a new task to your study plan for this day.'}
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="description" className="text-right">Description</Label>
                        <Input id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="category" className="text-right">Category</Label>
                        <Select value={category} onValueChange={(value: TaskCategory) => setCategory(value)}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                                {taskCategories.map(cat => (
                                    <SelectItem key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleSave}>Save Task</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}


export default function DayPage() {
    const params = useParams();
    const router = useRouter();
    const { date } = params;
    const { studyPlan, checkedTasks, handleToggleTask, isLoaded, addTask, updateTask, deleteTask } = useStudyProgress();
    
    const [dayData, setDayData] = useState<StudyDay | null>(null);
    const [nextDayData, setNextDayData] = useState<StudyDay | null>(null);
    const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [notificationPermission, setNotificationPermission] = useState('default');

    useEffect(() => {
        if ('Notification' in window) {
            setNotificationPermission(Notification.permission);
        }
    }, []);

    const handleRequestNotification = () => {
        if ('Notification' in window) {
            Notification.requestPermission().then(permission => {
                setNotificationPermission(permission);
                if (permission === 'granted') {
                    new Notification('JFT Basic Tracker', {
                        body: 'Notifications enabled! We will remind you about your study tasks.',
                        icon: '/logo.png'
                    });
                }
            });
        }
    };

    useEffect(() => {
        if (!isLoaded) return;
        const day = studyPlan.find(d => d.date === date);
        if (day) {
            setDayData(day);
            const dayIndex = studyPlan.findIndex(d => d.date === date);
            if (dayIndex !== -1 && dayIndex + 1 < studyPlan.length) {
                setNextDayData(studyPlan[dayIndex + 1]);
            } else {
                setNextDayData(null);
            }
        } else {
            // handle not found, maybe redirect
        }
    }, [date, isLoaded, studyPlan]);

    const handleOpenAddTaskDialog = () => {
        setEditingTask(null);
        setIsTaskDialogOpen(true);
    };

    const handleOpenEditTaskDialog = (task: Task) => {
        setEditingTask(task);
        setIsTaskDialogOpen(true);
    }
    
    const handleDeleteTask = (taskId: string) => {
        if (dayData) {
            deleteTask(dayData.date, taskId);
        }
    }

    const handleSaveTask = (description: string, category: TaskCategory) => {
        if (dayData) {
            if (editingTask) {
                updateTask(dayData.date, { ...editingTask, description, category });
            } else {
                addTask(dayData.date, description, category);
            }
        }
    }

    if (!isLoaded || !dayData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Loading...</p>
            </div>
        );
    }

    const isChecked = (taskId: string) => checkedTasks.has(taskId);

    return (
        <div className="container mx-auto max-w-4xl p-4 sm:p-6 lg:p-8">
            <header className="mb-8">
                <Button variant="ghost" onClick={() => router.push('/')} className="mb-4">
                    <ArrowLeft className="mr-2 size-4" />
                    Back to Plan
                </Button>
                <div className="flex justify-between items-start">
                     <div>
                        <h1 className="text-4xl font-bold font-headline text-primary">{format(parseISO(dayData.date), 'EEEE, MMMM d')}</h1>
                        <p className="text-muted-foreground mt-1">Day {dayData.dayNumber} of your study plan.</p>
                     </div>
                      {notificationPermission !== 'granted' && (
                        <Button onClick={handleRequestNotification} variant="outline" size="sm">
                            <Bell className="mr-2 size-4"/>
                            Enable Notifications
                        </Button>
                    )}
                </div>

            </header>
            
            <div className="space-y-8">
                <ScheduleTimeline />
                
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Today's Tasks</CardTitle>
                        <Button variant="outline" size="sm" onClick={handleOpenAddTaskDialog}>
                            <PlusCircle className="mr-2 size-4"/>
                            Add Task
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            {dayData.tasks.map(task => (
                                <TaskItem 
                                    key={task.id} 
                                    task={task} 
                                    isChecked={isChecked(task.id)} 
                                    onToggle={handleToggleTask}
                                    onEdit={handleOpenEditTaskDialog}
                                    onDelete={handleDeleteTask}
                                />
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {nextDayData && (
                     <Card className="bg-muted/30">
                        <CardHeader>
                            <CardTitle className="text-lg">Coming Up Tomorrow</CardTitle>
                             <CardDescription>{format(parseISO(nextDayData.date), 'EEEE, MMMM d')}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                               {nextDayData.tasks.map(task => (
                                   <li key={task.id}>{task.description}</li>
                               ))}
                            </ul>
                        </CardContent>
                    </Card>
                )}
            </div>

            <TaskDialog 
                isOpen={isTaskDialogOpen}
                onOpenChange={setIsTaskDialogOpen}
                onSave={handleSaveTask}
                task={editingTask}
            />

        </div>
    );
}

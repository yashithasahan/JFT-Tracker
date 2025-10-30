import { format, addDays } from 'date-fns';
import type { StudyPlan, Task, TaskCategory } from '@/lib/types';

// Helper to create tasks with unique IDs
const createTask = (day: number, index: number, description: string, category: TaskCategory): Task => ({
    id: `day${day}-task${index}`,
    description,
    category,
});

// Generates the full 56-day study plan
const generateFullStudyPlan = (): StudyPlan => {
    const startDate = new Date('2025-10-31T00:00:00');
    const plan: StudyPlan = [];
    const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    let lessonCounterA1 = 1;
    let lessonCounterA2_1 = 1;
    let lessonCounterA2_2 = 1;

    for (let i = 0; i < 56; i++) {
        const currentDate = addDays(startDate, i);
        const dayNumber = i + 1;
        const tasks: Task[] = [];
        
        // Days 1-2: Basics
        if (dayNumber <= 2) {
            tasks.push(createTask(dayNumber, 1, 'Hiragana Drills', 'drill'));
            tasks.push(createTask(dayNumber, 2, 'Katakana Drills', 'drill'));
            tasks.push(createTask(dayNumber, 3, 'Basic Greetings Practice', 'practice'));
        }
        // Days 3-20: Irodori A1 (18 lessons, spread over ~18 days)
        else if (dayNumber <= 20 && lessonCounterA1 <= 18) {
            tasks.push(createTask(dayNumber, 1, `Irodori A1: L${lessonCounterA1} (Grammar/Can-do)`, 'grammar'));
            tasks.push(createTask(dayNumber, 2, `Irodori A1: L${lessonCounterA1} (Listening/Practice)`, 'listening'));
            if(dayNumber % 2 === 0) { // Add reading every other day
                tasks.push(createTask(dayNumber, 3, `Irodori A1: L${lessonCounterA1} (Reading)`, 'reading'));
            }
            lessonCounterA1++;
        }
        // Day 21: Review A1
        else if (dayNumber === 21) {
             tasks.push(createTask(dayNumber, 1, 'Review Irodori A1 (Lessons 1-9)', 'review'));
             tasks.push(createTask(dayNumber, 2, 'Review Irodori A1 (Lessons 10-18)', 'review'));
             tasks.push(createTask(dayNumber, 3, 'Kanji Practice from A1', 'drill'));
        }
        // Days 22-38: Irodori A2-E1 (9 lessons, spread over ~17 days)
        else if (dayNumber <= 38 && lessonCounterA2_1 <= 9) {
            tasks.push(createTask(dayNumber, 1, `Irodori A2-E1: L${lessonCounterA2_1} (Grammar/Can-do)`, 'grammar'));
            tasks.push(createTask(dayNumber, 2, `Irodori A2-E1: L${lessonCounterA2_1} (Listening/Practice)`, 'listening'));
            if(dayNumber % 2 !== 0) { // Add reading on odd days
                tasks.push(createTask(dayNumber, 3, `Irodori A2-E1: L${lessonCounterA2_1} (Reading)`, 'reading'));
            }
            if(dayNumber % 2 === 0) lessonCounterA2_1++;
        }
        // Day 39: Review A2-E1
        else if (dayNumber === 39) {
             tasks.push(createTask(dayNumber, 1, 'Review Irodori A2-E1 (All Lessons)', 'review'));
             tasks.push(createTask(dayNumber, 2, 'Mid-point Self-Assessment', 'practice'));
        }
        // Days 40-54: Irodori A2-E2 (9 lessons, spread over ~15 days)
        else if (dayNumber <= 54 && lessonCounterA2_2 <= 9) {
            tasks.push(createTask(dayNumber, 1, `Irodori A2-E2: L${lessonCounterA2_2} (Grammar/Can-do)`, 'grammar'));
            tasks.push(createTask(dayNumber, 2, `Irodori A2-E2: L${lessonCounterA2_2} (Listening/Practice)`, 'listening'));
            if(dayNumber % 2 === 0) {
                 tasks.push(createTask(dayNumber, 3, `Irodori A2-E2: L${lessonCounterA2_2} (Kanji/Writing)`, 'reading'));
            }
            if(dayNumber % 2 !== 0) lessonCounterA2_2++;
        }
        // Days 55-56: Final Review
        else {
            tasks.push(createTask(dayNumber, 1, 'Final Review: Full A1 & A2', 'review'));
            tasks.push(createTask(dayNumber, 2, 'Mock JFT-Basic Test', 'practice'));
        }

        plan.push({
            date: format(currentDate, 'yyyy-MM-dd'),
            dayOfWeek: weekdays[currentDate.getDay()],
            dayNumber: dayNumber,
            tasks,
        });
    }

    return plan;
};

export const studyPlan: StudyPlan = generateFullStudyPlan();
export const totalTasks: number = studyPlan.reduce((acc, day) => acc + day.tasks.length, 0);

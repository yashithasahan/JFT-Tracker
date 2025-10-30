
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
    
    // 8 weeks = 56 days
    for (let i = 0; i < 56; i++) {
        const currentDate = addDays(startDate, i);
        const dayNumber = i + 1;
        const weekNumber = Math.floor(i / 7) + 1;
        const dayOfWeek = currentDate.getDay(); // 0 for Sunday, 6 for Saturday
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

        const tasks: Task[] = [];
        
        // WEEK 1: Katakana, Kanji & A1 Intro
        if (dayNumber === 1) { // Friday
             tasks.push(createTask(dayNumber, 1, 'Full Katakana Review Drill', 'drill'));
             tasks.push(createTask(dayNumber, 2, 'Learn first 10 essential Kanji', 'drill'));
        } else if (dayNumber === 2) { // Saturday
             tasks.push(createTask(dayNumber, 1, 'Review Katakana & Kanji 1-10', 'review'));
             tasks.push(createTask(dayNumber, 2, 'Learn Kanji 11-30', 'drill'));
             tasks.push(createTask(dayNumber, 3, 'Irodori A1: L1 (Grammar, Listening)', 'grammar'));
             tasks.push(createTask(dayNumber, 4, 'Irodori A1: L2 (Grammar, Listening)', 'listening'));
        } else if (dayNumber === 3) { // Sunday
             tasks.push(createTask(dayNumber, 1, 'Review Kanji 1-30', 'review'));
             tasks.push(createTask(dayNumber, 2, 'Learn Kanji 31-50', 'drill'));
             tasks.push(createTask(dayNumber, 3, 'Irodori A1: L3 (Full)', 'grammar'));
             tasks.push(createTask(dayNumber, 4, 'Irodori A1: L4 (Full)', 'grammar'));
        } else if (dayNumber >= 4 && dayNumber <= 7) { // Mon-Thurs
            const lesson = 4 + dayNumber - 3; // L5 to L8
            tasks.push(createTask(dayNumber, 1, `Irodori A1: L${lesson} (Grammar & Can-do)`, 'grammar'));
            tasks.push(createTask(dayNumber, 2, `Irodori A1: L${lesson} (Listening & Practice)`, 'listening'));
            tasks.push(createTask(dayNumber, 3, 'Daily Kanji Review (1-50)', 'review'));
        }
        
        // WEEK 2: A1 Progress
        else if (dayNumber >= 8 && dayNumber <= 14) {
            if (isWeekend) { // Sat, Sun
                const lessonStart = (dayNumber === 9) ? 13 : 15; // Day 9 is Sat, Day 10 is Sun
                tasks.push(createTask(dayNumber, 1, `Irodori A1: L${lessonStart} (Full)`, 'grammar'));
                tasks.push(createTask(dayNumber, 2, `Irodori A1: L${lessonStart+1} (Full)`, 'grammar'));
                tasks.push(createTask(dayNumber, 3, 'Week 1 Review (L1-8 & Kanji)', 'review'));
                tasks.push(createTask(dayNumber, 4, 'Learn Kanji 51-70', 'drill'));
            } else { // Fri, Mon-Thurs
                const lesson = 8 + dayNumber - 7; // L9 to L12, and L17-L18
                if (dayNumber === 8) { // Friday
                    tasks.push(createTask(dayNumber, 1, 'Irodori A1: L9 (Grammar)', 'grammar'));
                    tasks.push(createTask(dayNumber, 2, 'Irodori A1: L10 (Listening)', 'listening'));
                } else if (dayNumber >= 11 && dayNumber <= 12) { // Mon-Tues
                     tasks.push(createTask(dayNumber, 1, `Irodori A1: L${11 + dayNumber - 11} (Grammar)`, 'grammar'));
                     tasks.push(createTask(dayNumber, 2, `Irodori A1: L${11 + dayNumber - 11} (Practice)`, 'practice'));
                } else { // Wed-Thurs
                     tasks.push(createTask(dayNumber, 1, `Irodori A1: L${17 + dayNumber - 13} (Full)`, 'grammar'));
                }
            }
        }

        // WEEK 3: Finish A1, Start A2-1
        else if (dayNumber >= 15 && dayNumber <= 21) {
            if (isWeekend) {
                 tasks.push(createTask(dayNumber, 1, 'Full Irodori A1 Review (L1-18)', 'review'));
                 tasks.push(createTask(dayNumber, 2, 'Irodori A2-1: L3 & L4 (Full)', 'grammar'));
                 tasks.push(createTask(dayNumber, 3, 'Learn Kanji 71-100', 'drill'));
            } else {
                 const lessonA2 = Math.ceil((dayNumber-14)/2);
                 tasks.push(createTask(dayNumber, 1, `Irodori A2-1: L${lessonA2} (Grammar)`, 'grammar'));
                 tasks.push(createTask(dayNumber, 2, `Irodori A2-1: L${lessonA2} (Reading/Listening)`, 'reading'));
            }
        }

        // WEEK 4: A2-1 Progress
        else if (dayNumber >= 22 && dayNumber <= 28) {
            if (isWeekend) {
                tasks.push(createTask(dayNumber, 1, 'Review Irodori A2-1 (L1-8)', 'review'));
                tasks.push(createTask(dayNumber, 2, `Irodori A2-1: L9 (Full)`, 'grammar'));
                tasks.push(createTask(dayNumber, 3, 'Irodori A2-2: L1 (Full)', 'grammar'));
                tasks.push(createTask(dayNumber, 4, 'Learn more common Kanji (101-120)', 'drill'));
            } else {
                const lesson = 4 + dayNumber - 21; // L5 to L8
                tasks.push(createTask(dayNumber, 1, `Irodori A2-1: L${lesson} (Grammar/Can-do)`, 'grammar'));
                tasks.push(createTask(dayNumber, 2, `Irodori A2-1: L${lesson} (Listening/Practice)`, 'listening'));
            }
        }

        // WEEK 5: A2-2 Progress
        else if (dayNumber >= 29 && dayNumber <= 35) {
             if (isWeekend) {
                tasks.push(createTask(dayNumber, 1, 'Review Irodori A2-1 (All)', 'review'));
                tasks.push(createTask(dayNumber, 2, 'Irodori A2-2: L4 & L5 (Full)', 'grammar'));
                tasks.push(createTask(dayNumber, 3, 'Review all Kanji learned so far', 'review'));
            } else {
                const lesson = 1 + dayNumber - 28; // L2-L3
                tasks.push(createTask(dayNumber, 1, `Irodori A2-2: L${lesson} (Grammar/Can-do)`, 'grammar'));
                tasks.push(createTask(dayNumber, 2, `Irodori A2-2: L${lesson} (Listening/Practice)`, 'listening'));
            }
        }

        // WEEK 6: Finish A2-2
        else if (dayNumber >= 36 && dayNumber <= 42) {
            if (isWeekend) {
                tasks.push(createTask(dayNumber, 1, 'Full Irodori A2-2 Review (L1-9)', 'review'));
                tasks.push(createTask(dayNumber, 2, 'Take JFT Mock Test 1', 'practice'));
                tasks.push(createTask(dayNumber, 3, 'Review mistakes from mock test', 'review'));
            } else {
                 const lesson = 5 + dayNumber - 35; // L6 to L9
                tasks.push(createTask(dayNumber, 1, `Irodori A2-2: L${lesson} (Grammar)`, 'grammar'));
                tasks.push(createTask(dayNumber, 2, `Irodori A2-2: L${lesson} (Reading/Listening)`, 'reading'));
            }
        }

        // WEEK 7: Full Review
        else if (dayNumber >= 43 && dayNumber <= 49) {
            if (isWeekend) {
                tasks.push(createTask(dayNumber, 1, 'Take JFT Mock Test 2 (Timed)', 'practice'));
                tasks.push(createTask(dayNumber, 2, 'Review weak grammar points (A1 & A2)', 'review'));
                tasks.push(createTask(dayNumber, 3, 'Extensive reading practice', 'reading'));
            } else {
                 if (dayNumber % 2 !== 0) {
                    tasks.push(createTask(dayNumber, 1, `Full A1 Review (Grammar & Vocab)`, 'review'));
                 } else {
                    tasks.push(createTask(dayNumber, 1, `Full A2-1 Review (Grammar & Vocab)`, 'review'));
                 }
            }
        }

        // WEEK 8: Final Prep
        else if (dayNumber >= 50 && dayNumber <= 56) {
             if (isWeekend) {
                tasks.push(createTask(dayNumber, 1, 'Final Mock Test (Timed, from another source)', 'practice'));
                tasks.push(createTask(dayNumber, 2, 'Review all incorrect answers', 'review'));
                tasks.push(createTask(dayNumber, 3, 'Relax and light vocabulary review', 'review'));
            } else {
                tasks.push(createTask(dayNumber, 1, `Full A2-2 Review`, 'review'));
                tasks.push(createTask(dayNumber, 2, 'Focus on listening and speed reading drills', 'drill'));
            }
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

    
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
        
        // WEEK 1: Foundation & A1 Start
        if (dayNumber === 1) { // Friday
             tasks.push(createTask(dayNumber, 1, 'Quick Hiragana & Katakana Review', 'review'));
             tasks.push(createTask(dayNumber, 2, 'Irodori A1: L1 (Grammar, Can-do)', 'grammar'));
        } else if (dayNumber === 2) { // Saturday
             tasks.push(createTask(dayNumber, 1, 'Irodori A1: L1 (Listening, Reading)', 'listening'));
             tasks.push(createTask(dayNumber, 2, 'Irodori A1: L2 (Grammar, Can-do)', 'grammar'));
             tasks.push(createTask(dayNumber, 3, 'Basic Greetings Practice', 'practice'));
        } else if (dayNumber === 3) { // Sunday
             tasks.push(createTask(dayNumber, 1, 'Irodori A1: L2 (Listening, Reading)', 'listening'));
             tasks.push(createTask(dayNumber, 2, 'Irodori A1: L3 (Grammar, Can-do)', 'grammar'));
             tasks.push(createTask(dayNumber, 3, 'Kanji Drills (1-10)', 'drill'));
        } else if (dayNumber >= 4 && dayNumber <= 7) { // Mon-Thurs
            const lesson = Math.floor((dayNumber - 4) / 2) + 3; // L3-L4
            if(dayNumber % 2 == 0) {
                tasks.push(createTask(dayNumber, 1, `Irodori A1: L${lesson} (Grammar, Can-do)`, 'grammar'));
                tasks.push(createTask(dayNumber, 2, `Irodori A1: L${lesson+1} (Grammar, Can-do)`, 'grammar'));
            } else {
                tasks.push(createTask(dayNumber, 1, `Irodori A1: L${lesson} (Listening, Practice)`, 'listening'));
                tasks.push(createTask(dayNumber, 2, 'Kanji Drills (1-20)', 'drill'));
            }
        }
        
        // WEEK 2: A1 Progress
        else if (dayNumber >= 8 && dayNumber <= 14) {
            const lessonBase = 5;
            if (isWeekend) {
                const lesson = lessonBase + (dayNumber-8)*2;
                tasks.push(createTask(dayNumber, 1, `Irodori A1: L${lesson} (Grammar & Listening)`, 'grammar'));
                tasks.push(createTask(dayNumber, 2, `Irodori A1: L${lesson+1} (Grammar & Listening)`, 'grammar'));
                tasks.push(createTask(dayNumber, 3, 'Week 1 Review', 'review'));
            } else {
                const lesson = lessonBase + Math.floor((dayNumber-9)/1.5) + 3;
                tasks.push(createTask(dayNumber, 1, `Irodori A1: L${lesson} (Grammar/Can-do)`, 'grammar'));
                tasks.push(createTask(dayNumber, 2, `Irodori A1: L${lesson} (Listening/Practice)`, 'listening'));
            }
        }

        // WEEK 3: Finish A1, Start A2-1
        else if (dayNumber >= 15 && dayNumber <= 21) {
            const lessonA1 = 13 + Math.floor((dayNumber-15)/1.5);
            const lessonA2 = 1 + Math.floor((dayNumber-18)/2);
             if (isWeekend) {
                tasks.push(createTask(dayNumber, 1, 'Review Irodori A1 (L1-L9)', 'review'));
                tasks.push(createTask(dayNumber, 2, 'Review Irodori A1 (L10-L18)', 'review'));
                tasks.push(createTask(dayNumber, 3, 'Irodori A2-1: L1 (Full)', 'grammar'));
            } else {
                if(lessonA1 <= 18){
                    tasks.push(createTask(dayNumber, 1, `Irodori A1: L${lessonA1} (Grammar/Can-do)`, 'grammar'));
                    tasks.push(createTask(dayNumber, 2, `Irodori A1: L${lessonA1} (Listening/Practice)`, 'listening'));
                } else {
                    tasks.push(createTask(dayNumber, 1, `Irodori A2-1: L${lessonA2} (Grammar/Can-do)`, 'grammar'));
                    tasks.push(createTask(dayNumber, 2, `Irodori A2-1: L${lessonA2} (Reading)`, 'reading'));
                }
            }
        }

        // WEEK 4: A2-1 Progress
        else if (dayNumber >= 22 && dayNumber <= 28) {
            const lessonBase = 3;
             if (isWeekend) {
                const lesson = lessonBase + (dayNumber - 22);
                tasks.push(createTask(dayNumber, 1, `Irodori A2-1: L${lesson} (Full)`, 'grammar'));
                tasks.push(createTask(dayNumber, 2, `Irodori A2-1: L${lesson+1} (Full)`, 'listening'));
                tasks.push(createTask(dayNumber, 3, 'Week 3 Review', 'review'));
             } else {
                const lesson = lessonBase + Math.floor((dayNumber-22)/2);
                tasks.push(createTask(dayNumber, 1, `Irodori A2-1: L${lesson} (Grammar/Can-do)`, 'grammar'));
                tasks.push(createTask(dayNumber, 2, `Irodori A2-1: L${lesson} (Listening/Practice)`, 'listening'));
            }
        }

        // WEEK 5: Finish A2-1, Start A2-2
        else if (dayNumber >= 29 && dayNumber <= 35) {
            const lessonA2_1 = 7 + Math.floor((dayNumber-29)/2);
            const lessonA2_2 = 1 + Math.floor((dayNumber-32)/2);
             if (isWeekend) {
                tasks.push(createTask(dayNumber, 1, 'Review Irodori A2-1 (All 9 Lessons)', 'review'));
                tasks.push(createTask(dayNumber, 2, 'Irodori A2-2: L1 (Full)', 'grammar'));
                tasks.push(createTask(dayNumber, 3, 'Irodori A2-2: L2 (Full)', 'listening'));
            } else {
                if(lessonA2_1 <= 9){
                    tasks.push(createTask(dayNumber, 1, `Irodori A2-1: L${lessonA2_1} (Grammar & Reading)`, 'grammar'));
                } else {
                    tasks.push(createTask(dayNumber, 1, `Irodori A2-2: L${lessonA2_2} (Grammar/Can-do)`, 'grammar'));
                    tasks.push(createTask(dayNumber, 2, `Irodori A2-2: L${lessonA2_2} (Listening/Practice)`, 'listening'));
                }
            }
        }

        // WEEK 6: A2-2 Progress
        else if (dayNumber >= 36 && dayNumber <= 42) {
             const lessonBase = 3;
             if (isWeekend) {
                const lesson = lessonBase + (dayNumber - 36);
                tasks.push(createTask(dayNumber, 1, `Irodori A2-2: L${lesson} (Full)`, 'grammar'));
                tasks.push(createTask(dayNumber, 2, `Irodori A2-2: L${lesson+1} (Full)`, 'listening'));
                tasks.push(createTask(dayNumber, 3, 'Week 5 Review & Kanji', 'review'));
             } else {
                const lesson = lessonBase + Math.floor((dayNumber-36)/2);
                tasks.push(createTask(dayNumber, 1, `Irodori A2-2: L${lesson} (Grammar/Can-do)`, 'grammar'));
                tasks.push(createTask(dayNumber, 2, `Irodori A2-2: L${lesson} (Listening/Practice)`, 'listening'));
            }
        }

        // WEEK 7: Finish A2-2 & Review
        else if (dayNumber >= 43 && dayNumber <= 49) {
            const lessonBase = 7;
            if (isWeekend) {
                tasks.push(createTask(dayNumber, 1, `Review Irodori A2-2 (L1-L9)`, 'review'));
                tasks.push(createTask(dayNumber, 2, `Full A1 & A2-1 Kanji Review`, 'review'));
                tasks.push(createTask(dayNumber, 3, 'Practice JFT Mock Test 1', 'practice'));
            } else {
                const lesson = lessonBase + Math.floor((dayNumber-43)/2);
                if (lesson <= 9) {
                    tasks.push(createTask(dayNumber, 1, `Irodori A2-2: L${lesson} (Grammar & Reading)`, 'grammar'));
                } else {
                    tasks.push(createTask(dayNumber, 1, `Full A1 Review`, 'review'));
                }
            }
        }

        // WEEK 8: Final Prep
        else if (dayNumber >= 50 && dayNumber <= 56) {
             if (isWeekend) {
                tasks.push(createTask(dayNumber, 1, 'Full Mock Test (Timed)', 'practice'));
                tasks.push(createTask(dayNumber, 2, 'Review incorrect answers', 'review'));
                tasks.push(createTask(dayNumber, 3, 'Relax and light vocabulary review', 'review'));
            } else {
                tasks.push(createTask(dayNumber, 1, `Full A2-1 & A2-2 Review`, 'review'));
                tasks.push(createTask(dayNumber, 2, 'Practice JFT Mock Test 2', 'practice'));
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

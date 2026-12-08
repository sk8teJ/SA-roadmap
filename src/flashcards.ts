import {sectionId} from './sectionIds';
import {interviewSource} from './interviewCards';

export type Card={id:string;sectionId:string;question:string;answer:string};

// Новый ID не наследует оценки и очередь старого учебного банка.
export const flashcards:Card[]=interviewSource.slice(0,100).map(([section,question,answer],index)=>({
 id:`interview-${String(index+1).padStart(3,'0')}`,
 sectionId:sectionId(section),
 question,
 answer,
}));

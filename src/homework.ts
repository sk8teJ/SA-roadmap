export const TEMPLATE_URL='https://docs.google.com/document/d/1f-6Xk3SBQYJwm_BMB1Xc7dplGth4AmHzasTjF2sSMaM/edit?tab=t.0';

export type HomeworkStep={id:string;title:string;detail:string;url?:string;action?:string};
export type HomeworkPart={id:string;title:string;description:string;stepIds:string[];fileUrl?:string;questions?:string[]};
export type Homework={id:string;title:string;description:string;steps:HomeworkStep[];parts?:HomeworkPart[]};

// New assignments are added here from the user's actual instructions.
export const homework:Homework[]=[{
 id:'hw-json',
 title:'Задание 1: конспект и JSON',
 description:'Законспектировать материал до «Сбора требований», пройти тренажёр, исправить JSON из задания и оформить результат в своей копии шаблона.',
 steps:[
  {id:'hw-json-notes-50',title:'Конспект до «Сбора требований»',detail:'Введение и ориентиры, роль аналитика, методологии разработки, требования и их артефакты до конца сравнения User Story и Use Case. Сам «Сбор требований» входит во второе задание.'},
  {id:'hw-json-course',title:'Пройти JSON-тренажёр',detail:'Открой страницу сравнения JSON и выполни упражнения.',url:'https://json.qa.studio/diff',action:'Открыть тренажёр'},
  {id:'hw-json-task',title:'Исправить JSON из задания',detail:'В PDF шесть исходных фрагментов. Исправленные варианты запиши рядом с оригиналами во вкладке JSON своей копии шаблона.',url:'/homework/json-task.pdf',action:'Открыть PDF'}
 ]
},{
 id:'hw-assignment-2',
 title:'Задание 2: конспект, требования и методологии',
 description:'Четыре части одного домашнего задания. Результаты оформи в своей копии шаблона.',
 steps:[
  {id:'hw-notes-50-done',title:'Конспект готов',detail:''},
  {id:'hw-user-stories-done',title:'User Stories готовы',detail:''},
  {id:'hw-use-case-scenarios-done',title:'Use Case Scenarios готовы',detail:''},
  {id:'hw-methodologies-answers',title:'Ответы на все 10 вопросов готовы',detail:''}
 ],
 parts:[
  {id:'hw2-notes',title:'Конспект от «Сбора требований» до «Баз данных и SQL»',description:'Начни со «Сбора требований» и закончи блок о требованиях. Затем законспектируй моделирование процессов и данных, интерфейсы и технические основы. Базы данных и SQL входят в третье задание.',stepIds:['hw-notes-50-done']},
  {id:'hw2-us',title:'User Stories',description:'Написать по четыре истории для маркетплейса, ИИ-сервиса и мобильного банка. Объяснить ценность и оценить каждую историю по INVEST.',fileUrl:'/homework/us-task.pdf',stepIds:['hw-user-stories-done']},
  {id:'hw2-ucs',title:'Use Case Scenarios',description:'Описать три сценария по шаблону UCS: поиск на маркетплейсе, заявку на кредитную карту и авторизацию X5ID. Для каждого нужен основной поток и не менее двух альтернативных. Не вводи реальные телефон и паспортные данные.',fileUrl:'/homework/ucs-task.pdf',stepIds:['hw-use-case-scenarios-done']},
  {id:'hw2-questions',title:'Вопросы по методологиям',description:'Ответить на вопросы только своими словами, без нейросетей и помощников. Ответы записать в своей копии шаблона.',stepIds:['hw-methodologies-answers'],questions:[
   'Что такое методология разработки ПО?',
   'Что такое Waterfall? Основные черты.',
   'Что такое Agile? Основные принципы.',
   'Что такое Scrum? Основные черты.',
   'Что такое Kanban? Основные черты.',
   'Чем Scrum отличается от Kanban?',
   'Какой элемент Kanban может быть использован в Scrum?',
   'Что такое спринт в Scrum?',
   'Какие основные ритуалы есть в Scrum?',
   'Что такое стори поинт?'
  ]}
 ]
},{
 id:'hw-assignment-3',
 title:'Задание 3: базы данных и SQL, диаграммы и артефакты',
 description:'Оформи конспект и решения задач в своей копии шаблона.',
 steps:[
  {id:'hw3-notes',title:'Конспект готов',detail:''},
  {id:'hw3-tasks',title:'Все три задачи выполнены',detail:''},
  {id:'hw3-theory',title:'Теория прочитана',detail:''}
 ],
 parts:[
  {id:'hw3-notes',title:'Конспект блока «Базы данных и SQL»',description:'Законспектируй весь блок. Ориентир по исходному материалу — третьи 50 страниц, до страницы 150 из 339.',stepIds:['hw3-notes']},
  {id:'hw3-tasks',title:'Задачи 1–3',description:'Выполни три задачи из PDF. Для первой выбери знакомый объект или сервис и нарисуй несколько диаграмм, которые покажут, как он устроен. Подойдут холодильник, банковское приложение или Ozon.',fileUrl:'/homework/tasks-1-3.pdf',stepIds:['hw3-tasks']},
  {id:'hw3-theory',title:'Основные артефакты требований',description:'Прочитай в PDF о том, в каком виде аналитик передаёт результаты своей работы команде.',fileUrl:'/homework/artifacts.pdf',stepIds:['hw3-theory']}
 ]
}];

export function documentUrl(value:string):string|null{
 try{
  const url=new URL(value.trim());
  const match=url.pathname.match(/^\/document\/d\/([a-zA-Z0-9_-]{20,})(?:\/|$)/);
  if(url.protocol!=='https:'||url.hostname!=='docs.google.com'||!match)return null;
  const tab=url.searchParams.get('tab');
  return `https://docs.google.com/document/d/${match[1]}/edit${tab&&/^t\.[a-zA-Z0-9_-]+$/.test(tab)?`?tab=${tab}`:''}`;
 }catch{return null}
}

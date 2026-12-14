import {homework} from './homework';
import type {Topic} from './catalog';
import './home.css';

type Props={gaugeReady:boolean;topics:Topic[];progress:(name:string)=>number;mastered:number;total:number;reading:{title:string;group:string}|null;homeworkDone:string[];onAbout:()=>void;complete:boolean;onMap:(name?:string)=>void;onRead:()=>void;onHomework:()=>void};

export default function HomePage({gaugeReady,topics,progress,mastered,total,reading,homeworkDone,onMap,onRead,onHomework,onAbout,complete}:Props){
 const next=homework.flatMap(item=>item.steps.map(step=>({item,step}))).find(({step})=>!homeworkDone.includes(step.id));
 const homeworkTotal=homework.reduce((sum,item)=>sum+item.steps.length,0);
 const homeworkMarked=homework.reduce((sum,item)=>sum+item.steps.filter(step=>homeworkDone.includes(step.id)).length,0);
 const percentage=total?Math.round(mastered/total*100):0;
 const gaugeValue=percentage,displayPercentage=percentage;
 const angle=Math.PI*(1-gaugeValue/100);
 const needleX=120+72*Math.cos(angle);
 const needleY=125-72*Math.sin(angle);
 const mix=(from:string,to:string,part:number)=>`color-mix(in srgb, ${from} ${100-part}%, ${to} ${part}%)`;
 const arcColor=gaugeValue<=50?mix('var(--accent)','var(--gauge-yellow)',gaugeValue*2):gaugeValue<=70?mix('var(--gauge-yellow)','var(--gauge-orange)',(gaugeValue-50)*5):mix('var(--gauge-orange)','var(--gauge-red)',(gaugeValue-70)*100/30);
 return <><main className="home-page">
  <div className="home-intro"><div><h1>Системный<br/>аналитик</h1></div><div className="home-gauge" data-ready={gaugeReady} role="progressbar" aria-label="Освоение тем" aria-valuenow={mastered} aria-valuemax={total||1} aria-valuemin={0} aria-valuetext={`${mastered} из ${total} тем освоено`}><div className="home-gauge-face"><svg viewBox="0 0 240 155" aria-hidden="true"><path className="gauge-arc gauge-arc-base" d="M 26 125 A 94 94 0 0 1 214 125" pathLength="100"/><path className="gauge-arc gauge-arc-light" d="M 26 125 A 94 94 0 0 1 214 125" pathLength="100" strokeDashoffset={100-gaugeValue} style={{stroke:arcColor,filter:`drop-shadow(0 0 4px ${arcColor})`}}/>{Array.from({length:21},(_,i)=>{const a=Math.PI+i*Math.PI/20;const x1=120+77*Math.cos(a),y1=125+77*Math.sin(a),x2=120+(i%5===0?91:86)*Math.cos(a),y2=125+(i%5===0?91:86)*Math.sin(a);return <line key={i} className="gauge-tick" style={{animationDelay:`${.18+i*.018}s`}} x1={x1} y1={y1} x2={x2} y2={y2}/>})}<text className="gauge-label" x="22" y="145">0</text><text className="gauge-label" x="112" y="22">50</text><text className="gauge-label" x="205" y="145">100</text><text className="gauge-percent" x="120" y="109" textAnchor="middle">{displayPercentage}%</text><g className="gauge-needle"><line x1="120" y1="125" x2={needleX} y2={needleY}/><circle cx="120" cy="125" r="7"/></g></svg></div><p>Освоено {mastered} из {total} уроков</p></div></div>
  <div className="home-grid"><section className="home-next" aria-labelledby="home-next-title"><div className="home-card-top"><span>01 / ПРОДОЛЖИТЬ</span><span className="home-status">{complete?'Курс пройден':reading?'В процессе':'С чего начать'}</span></div><div><p className="home-overline">{reading?.group||'УЧЕБНЫЙ МАТЕРИАЛ'}</p><h2 id="home-next-title">{complete?'Все уроки освоены':reading?.title||'Кто такой системный аналитик'}</h2><p>{reading?'Открой последнюю тему и продолжи читать материал.':'Открой первую тему учебного материала.'}</p></div><button className="home-primary" onClick={complete?onHomework:onRead}>{complete?'Перейти к практике':reading?'Вернуться к теме':'Начать обучение'} <span aria-hidden="true">↗</span></button>{!reading&&<button className="home-link" onClick={onAbout}>О курсе →</button>}</section>
  <section className="home-map-card" aria-labelledby="home-map-title"><div className="home-card-top"><span>02 / КАРТА НАВЫКОВ</span><span>{topics.length} направлений</span></div><h2 id="home-map-title">Весь маршрут</h2><div className="home-directions">{topics.map(item=><button key={item.name} onClick={()=>onMap(item.name)}>{item.name}<small>{progress(item.name)}% освоено →</small></button>)}</div><button className="home-link" onClick={()=>onMap()}>Открыть карту <span aria-hidden="true">→</span></button></section>

  <section className="home-small-card" aria-labelledby="home-practice-title"><div className="home-card-top"><span>03 / ПРАКТИКА</span><span className="home-status">{homeworkMarked} / {homeworkTotal} отметок</span></div><h2 id="home-practice-title">{next?next.item.title:'Домашние задания'}</h2><p>{next?`Следующий шаг — ${next.step.title.replace("Конспект: 50 страниц","Написать 50 страниц конспекта")}.`:'Отметки сделаны. Остальные части заданий доступны в карточках практики.'}</p><button className="home-link" onClick={onHomework}>Открыть практику <span aria-hidden="true">→</span></button></section></div>
 </main></>;
}

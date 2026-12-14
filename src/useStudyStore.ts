import {useEffect,useRef,useState} from 'react';
import {readStudy,saveStudy} from './studyState';

export function useStudyStore(){
 const [study,setStudy]=useState(readStudy);
 const persisted=useRef(study);
 useEffect(()=>{if(persisted.current===study)return;saveStudy(study);persisted.current=study},[study]);
 return [study,setStudy] as const;
}

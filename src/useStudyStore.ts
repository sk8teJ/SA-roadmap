import {useEffect,useState} from 'react';
import {readStudy,saveStudy} from './studyState';

export function useStudyStore(){
 const [study,setStudy]=useState(readStudy);
 useEffect(()=>{saveStudy(study)},[study]);
 return [study,setStudy] as const;
}

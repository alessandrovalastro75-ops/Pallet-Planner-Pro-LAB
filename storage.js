export const key='3p-lab-v01';
export function load(){try{return JSON.parse(localStorage.getItem(key))||{boxes:[],profiles:[],orders:[]}}catch{return {boxes:[],profiles:[],orders:[]}}}
export function save(data){localStorage.setItem(key,JSON.stringify(data))}
export function download(data){const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='3P-LAB.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
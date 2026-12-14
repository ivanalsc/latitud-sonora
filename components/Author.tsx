export default function Author({text}:{text?:string}){
 const detail=text?.replace(/^Ivana\s*·\s*/, '');
 return <><a href="https://ivana-dev.vercel.app/" target="_blank" rel="noreferrer">Ivana</a>{detail&&<> · {detail}</>}</>;
}

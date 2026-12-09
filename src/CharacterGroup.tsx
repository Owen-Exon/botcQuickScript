import type { character, characterJinxes } from "./types/botcTypes"
import { Character } from "./Character";

interface CharacterGroupProps {
  group:character[];
  noCols:number;
  noBar?:boolean;
  jinxes:characterJinxes[];
}

export function CharacterGroup({group,noCols,jinxes,noBar=false}:CharacterGroupProps) {
  
  if (group.length === 0) {return}
  return (
    <div className={`CharacterGrid ${noBar ? "noBar" : ""}`} style={{gridTemplateColumns:`repeat(${noCols.toString()},1fr)`}}>
      {group.map((character,i) => {
        const theseJinxes = jinxes.find((testChar) => testChar.character === character)?.jinxes
        return (
          <Character key={i} character={character} jinxes={theseJinxes}/>
        )
      })}
    </div>
  )
}
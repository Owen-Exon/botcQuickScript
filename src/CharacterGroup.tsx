import type { character } from "./types/botcTypes"

interface CharacterGroupProps {
  group:character[];
  noCols:number;
  noBar?:boolean;
}

export function CharacterGroup({group,noCols,noBar=false}:CharacterGroupProps) {
  if (group.length === 0) {return}
  return (
    <div className={`CharacterGrid ${noBar ? "noBar" : ""}`} style={{gridTemplateColumns:`repeat(${noCols.toString()},1fr)`}}>
      {group.map((character,i) => {
        return (
          <img src={character.icon} key={i} className="characterIcon" />
        )
      })}
    </div>
  )
}
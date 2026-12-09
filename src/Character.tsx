import type { character, jinx } from "./types/botcTypes"

interface CharacterProps {
  character:character;
  jinxes?:jinx[];
}

export function Character({character,jinxes = []}:CharacterProps){    
  return (
    <div className="characterElement">
      <img src={character.icon} className="characterIcon" />
      <div className="jinxContainer">
        {jinxes.map((jinx,i) => {
          return (
            <img src={jinx.character.icon} key={i} className="characterJinx" />
          )
        })}
      </div>
    </div>
  )
}
import './App.css'
import type { groupedCharacters, characterJinxes } from './types/botcTypes'
import { CharacterGroup } from './CharacterGroup';

interface ScriptContainerProps {
  name:string;
  author:string;
  scriptCharacters:groupedCharacters;
  bootlegger:string[];
  noCols:number;
  jinxes:characterJinxes[];
}

export function ScriptContainer({name,author,scriptCharacters,noCols,jinxes}:ScriptContainerProps) {
  return (
    <div id='ScriptContainer'>
      <div id="scriptInfoContainer">
        <h1 id='scriptName'>{name}</h1>
        <h2 id='scriptAuthor'>{author}</h2>
      </div>
      <div id="charactersContainer">
        <CharacterGroup group={scriptCharacters.townsfolk} noCols={noCols} jinxes={jinxes}/>
        <CharacterGroup group={scriptCharacters.outsider} noCols={noCols} jinxes={jinxes}/>
        <CharacterGroup group={scriptCharacters.minion} noCols={noCols} jinxes={jinxes}/>
        <CharacterGroup group={scriptCharacters.demon} noCols={noCols} jinxes={jinxes}/>
        <CharacterGroup group={scriptCharacters.fabled.concat(scriptCharacters.loric)} noCols={noCols} jinxes={jinxes}/>
        {/* <CharacterGroup group={scriptCharacters.fabled} noCols={noCols} jinxes={jinxes}/> */}
        {/* <CharacterGroup group={scriptCharacters.loric} noCols={noCols} jinxes={jinxes}/> */}
      </div>
    </div>
  )
}
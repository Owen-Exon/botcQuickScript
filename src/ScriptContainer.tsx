import './App.css'
import type { groupedCharacters } from './types/botcTypes'
import { CharacterGroup } from './CharacterGroup';

interface ScriptContainerProps {
  name:string;
  author:string;
  scriptCharacters:groupedCharacters;
  bootlegger:string[];
  noCols:number;
}

export function ScriptContainer({name,author,scriptCharacters,noCols}:ScriptContainerProps) {
  return (
    <div id='ScriptContainer'>
      <div id="scriptInfoContainer">
        <h1 id='scriptName'>{name}</h1>
        <h2 id='scriptAuthor'>{author}</h2>
      </div>
      <div id="charactersContainer">
        <CharacterGroup group={scriptCharacters.townsfolk} noCols={noCols}></CharacterGroup>
        <CharacterGroup group={scriptCharacters.outsider} noCols={noCols}></CharacterGroup>
        <CharacterGroup group={scriptCharacters.minion} noCols={noCols}></CharacterGroup>
        <CharacterGroup group={scriptCharacters.demon} noCols={noCols}></CharacterGroup>
        <CharacterGroup group={scriptCharacters.loric} noCols={noCols}></CharacterGroup>
        <CharacterGroup group={scriptCharacters.fabled} noCols={noCols}></CharacterGroup>
      </div>
    </div>
  )
}
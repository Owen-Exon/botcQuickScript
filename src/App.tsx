import './App.css'
import { ScriptContainer } from './ScriptContainer'
import React,{ useState } from 'react'
import roles from "./botcData/roles.json"
import jinxes from "./botcData/jinxes.json"
import { createDefaultGroupedCharacters, type character, type groupedCharacters, type characterJinxes } from './types/botcTypes'
import downloadjs from 'downloadjs';
import html2canvas from 'html2canvas';

function findRole(roleName:string): character {
  const role = roles.find((role) => (role.id === roleName))
  if (!role) {return {
    id:"character error",
    name:"character error",
    edition:"character error",
    team:"Loric",
    icon:"botcIcon/custom.webp",
    reminders:[],
    setup:false,
    ability:"Character Error",
    flavor:"Character Error",
  }}

  const char = {
    ...role,
    icon: `botcIcon/${role.id}${
      ["townsfolk", "outsider"].includes(role.team)
        ? "_g"
        : ["minion", "demon"].includes(role.team)
          ? "_e"
          : ""
    }.webp`
  } as character;

  return char 
}

const djinnChar = findRole("djinn")

export default function App() {
  // const [jsonData,setjsonData] = useState<object>()
  const [scriptCharacters, setScriptCharacters] = useState<groupedCharacters>(createDefaultGroupedCharacters);
  const [scriptJinxes,setScriptJinxes] = useState<characterJinxes[]>([]);
  const [name,setName] = useState("Unnamed Script");
  const [author,setAuthor] = useState("Unknown")
  const [bootlegger,setBootlegger] = useState<string[]>([])
  const [noCols,setNoCols] = useState(5)
  const [debugMode,setDebugMode] = useState(false)

  async function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) {return};

    try {
      const text = await file.text();
      const json = JSON.parse(text) as (object|string)[];
      
      // setjsonData(json)

      const newGroupedChars = createDefaultGroupedCharacters()
      const newJinxes:characterJinxes[] = []

      json.forEach(item => {
        if (typeof item === 'string') {
          if (item === 'djinn') {return}
          
          const role = findRole(item)
          newGroupedChars[role.team as keyof groupedCharacters].push(role)

          const possibleJinxes = jinxes.find((char) => char.id === item)?.jinx
          if (!possibleJinxes) {return}

          const jinxedChars = possibleJinxes
            .filter((possibleJinx) => json.includes(possibleJinx.id))
            .map((charJinx) => {return {
              character:findRole(charJinx.id),reason:charJinx.reason
            }})
          
            if (jinxedChars.length === 0) {return}

          newJinxes.push({
            character:role,
            jinxes:jinxedChars
          })

        } else if (typeof item === 'object') {
          if (!("id" in item)) {return}
          if (item.id === "_meta") {
            if ("name" in item) {setName(item.name as string)}
            if ("author" in item) {setAuthor(item.author as string)}
            if ("bootlegger" in item) {setBootlegger(item.bootlegger as string[])}
          }
        } else {
          console.error("Unexpected Data Type")
        }
      });
      newJinxes.sort((a,b) => {
        if (a.character <= b.character) {
          return -1
        } else {
          return 1
        }
      })
      if (newJinxes.length > 0 && !newGroupedChars.loric.includes(djinnChar)) {newGroupedChars.fabled.splice(0,0,{...djinnChar})}
      setScriptCharacters(newGroupedChars)
      setScriptJinxes(newJinxes)
    } catch {
      alert("error")
    }

  };

  function handleDebugChange(e: React.ChangeEvent<HTMLInputElement>) {
    const captureElement = document.getElementById("ScriptContainer")
    if (!captureElement) {return}
    setDebugMode(e.target.checked)
    
    if (debugMode) {captureElement.classList.remove("capture")}
    else {captureElement.classList.add("capture")}
  }

  async function handleCapture() {
    const captureElement = document.getElementById("ScriptContainer")
    if (!captureElement) {return}
    captureElement.classList.add("capture")

    const canvas = await html2canvas(captureElement);
    const dataURL = canvas.toDataURL('image/png');
    downloadjs(dataURL, `${name} (miniScript).png`, 'image/png');
    if (!debugMode) {captureElement.classList.remove("capture")}
  }

  return (
    <>
      <div id='leftColumn'>
        <h1 id="pageTitle">Mini-script maker</h1>
        <p><em className='WORKINPROGRESS' >This page is a work in progress, it may not function as intended and not all scripts will be possible to display.</em></p>
        <br />
        <label htmlFor="fileSelect">Select a file:</label><br />
        <input
          type="file"
          id='fileSelect'
          name='fileSelect'
          accept=".json"
          onChange={(e) => {void onFileChange(e)}}
        />
        <br /><br />
        <label htmlFor="noCols"># Columns </label>
        <input
          type="number"
          name='noCols'
          id='noCols'
          onChange={(e) => {setNoCols(parseInt(e.target.value))}}
          value={noCols}
        />
        <br /><br />
        <button onClick={() => {void handleCapture()}}>Click to Download</button>        
        <br /><br />
        <label htmlFor="Debug Mode">Debug Mode </label>
        <input 
          id='Debug Mode'
          type="checkbox"
          name='Debug Mode'
          onChange={(e) => {handleDebugChange(e)}}
        />
        <br /><br />
        <a className="toInstructionsButton" href="/miniScript"></a>
        {/* {jsonData && (<pre id='jsonDisplay'>{JSON.stringify(jsonData, null, 2)}</pre>)} */}
      </div>
      <div id="rightColumn">
        <ScriptContainer name={name} author={author} scriptCharacters={scriptCharacters} bootlegger={bootlegger} noCols={noCols} jinxes={scriptJinxes}></ScriptContainer>
      </div>
    </>
  );
}
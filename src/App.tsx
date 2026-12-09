import './App.css'
import { ScriptContainer } from './ScriptContainer'
import React,{ useState } from 'react'
import roles from "./botcData/roles.json"
import { createDefaultGroupedCharacters, type character, type groupedCharacters, type jinx } from './types/botcTypes'

function findRole(roleName:string): character|undefined {
  const role = roles.find((role) => (role.id === roleName))
  if (!role) {return} 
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

export default function App() {
  const [jsonData,setjsonData] = useState<object>()
  const [scriptCharacters, setScriptCharacters] = useState<groupedCharacters>(createDefaultGroupedCharacters);
  const [name,setName] = useState("Unnamed Script");
  const [author,setAuthor] = useState("Unknown")
  const [bootlegger,setBootlegger] = useState<string[]>([])
  const [noCols,setNoCols] = useState(5)

  async function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) {return};

    try {
      const text = await file.text();
      const json = JSON.parse(text) as (object|string)[];
      
      setjsonData(json)

      const newGroupedChars = createDefaultGroupedCharacters()

      json.forEach(item => {
        if (typeof item === 'string') {
          const role = findRole(item)
          if (!role) {return}
          newGroupedChars[role.team as keyof groupedCharacters].push(role)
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
      setScriptCharacters(newGroupedChars)
    } catch {
      alert("error")
    }

  };

  return (
    <>
      <div id='leftColumn'>
        <h2>Select JSON File</h2>
        <input
          type="file"
          accept=".json"
          onChange={(e) => {void onFileChange(e)}}
        />
        <input
          type="number"
          onChange={(e) => {setNoCols(parseInt(e.target.value))}}
          value={noCols}
        />
        {jsonData && (
          <pre id='jsonDisplay'>{JSON.stringify(jsonData, null, 2)}</pre>
        )}
      </div>
      <div id="rightColumn">
        <ScriptContainer name={name} author={author} scriptCharacters={scriptCharacters} bootlegger={bootlegger} noCols={noCols}></ScriptContainer>
      </div>
    </>
  );
}
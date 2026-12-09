export interface character {
  id:string;
  name:string;
  edition:string;
  team:string;
  icon:string;
  firstNightReminder?:string;
  otherNightReminder?:string;
  reminders:string[]
  setup:boolean;
  ability:string;
  flavor:string;
}

export interface groupedCharacters {
  townsfolk:character[];
  outsider:character[];
  minion:character[];
  demon:character[];
  loric:character[];
  fabled:character[];
  traveller:character[]
}

export function createDefaultGroupedCharacters(): groupedCharacters {
  return {
    townsfolk:[],
    outsider:[],
    minion:[],
    demon:[],
    loric:[],
    fabled:[],
    traveller:[],
  };
}

export interface characterJinxes {
  character:character,
  jinxes:jinx[]
}

export interface jinx {
  character:character;
  reason:string
}
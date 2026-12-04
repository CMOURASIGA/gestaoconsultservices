export function centerField(value){if(value===undefined||value===null||value==="")return "";if(typeof value!=="string"||value.length>80||/[\u0000-\u001f\u007f]/.test(value))throw Error("INVALID_CENTER");return value.trim().replace(/\s+/g," ");}
export function centerKey(value){return centerField(value).normalize("NFC").toLocaleLowerCase("pt-BR");}

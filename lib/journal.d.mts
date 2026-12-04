export type State={id:string;version:number;archived:boolean;data:Record<string,any>};
export function fold(rows:unknown[][]):{states:Map<string,State>;operations:Map<string,"applied"|"conflict">};
export function event(op:string,id:string,action:"create"|"patch"|"archive",base:number,data:Record<string,unknown>,when?:string):(string|number)[];
export function visible(rows:unknown[][]):({id:string;version:number}&Record<string,any>)[];

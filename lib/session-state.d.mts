export function workspaceMode(configured:unknown,requested:unknown,status:number):"live"|"demo"|"login"|"unavailable";
export function canonicalTarget(expected:unknown,current:string):string|null;
export function originAllowed(value:unknown,expected:string):boolean;
export function sessionFailure(code:string):"login"|"unavailable";
export function compactToken<T extends {access_token:string;refresh_token?:string;expires_in:number;scope?:string;expires_at?:number}>(t:T):{access_token:string;refresh_token?:string;expires_in:number;scope?:string;expires_at?:number};
export function providerAuthorizationUrl(value:unknown,provider:string):string|null;

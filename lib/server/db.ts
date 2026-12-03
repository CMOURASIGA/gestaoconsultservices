import {Pool} from "pg";
let pool:Pool|undefined;
export function database(){if(!process.env.DATABASE_URL)throw Error("DATABASE_NOT_CONFIGURED");return pool??=new Pool({connectionString:process.env.DATABASE_URL,max:3,connectionTimeoutMillis:5000});}

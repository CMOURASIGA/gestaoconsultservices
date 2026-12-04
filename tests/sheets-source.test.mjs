import test from "node:test";import assert from "node:assert/strict";import {sheetId,sourceRange} from "../lib/sheets-source.mjs";
const id="Abcdefghijklmnop_123";
test("only canonical Google Sheets URL or ID accepted",()=>{assert.equal(sheetId(id),id);assert.equal(sheetId("https://docs.google.com/spreadsheets/d/"+id+"/edit#gid=0"),id);for(const s of ["https://docs.google.com.evil.test/spreadsheets/d/"+id,"http://docs.google.com/spreadsheets/d/"+id,"https://evil.test/"+id,"https://docs.google.com:999/spreadsheets/d/"+id])assert.equal(sheetId(s),null);});
test("source range escapes sheet names and caps size",()=>{assert.equal(sourceRange("João's 2027",2000,90),"'João''s 2027'!A1:AZ1002");assert.equal(sourceRange("Contas",10,5),"'Contas'!A1:E10");});

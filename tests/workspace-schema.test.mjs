import test from "node:test";import assert from "node:assert/strict";import {planHeaders} from "../lib/workspace-schema.mjs";
const header=["operacao_id","registro_id","acao","versao_base","data_utc","dados_json"];
test("interrupted workspace initialization only initializes blank tabs",()=>{assert.deepEqual(planHeaders(["A","B"],header,[[header,["existing"]],[]]),[{range:"B!A1:F1",values:[header]}]);});
test("incompatible header is never overwritten",()=>{assert.throws(()=>planHeaders(["A"],header,[[["other"]]]));assert.throws(()=>planHeaders(["A"],header,[[[],["existing"]]]));});
test("fully initialized workspace produces no writes",()=>assert.deepEqual(planHeaders(["A"],header,[[header]]),[]));

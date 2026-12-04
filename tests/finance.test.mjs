import test from "node:test";import assert from "node:assert/strict";import {csvRows,validDate,cents,parseFinanceCsv,dueStatus} from "../lib/finance.mjs";
test("CSV quoted separator and CRLF",()=>assert.deepEqual(csvRows('a;b\r\n"foo;bar";"x""y"\r\n'),[["a","b"],["foo;bar",'x"y']]));
test("malformed CSV",()=>{assert.throws(()=>csvRows('"x'));assert.throws(()=>csvRows('"x"z'));});
test("dates including leap year",()=>{assert.equal(validDate("29/02/2028"),"2028-02-29");assert.equal(validDate("29/02/2027"),null);assert.equal(validDate("31/04/2027"),null);});
test("BRL exact cents",()=>{assert.equal(cents("R$ 1.234,56"),123456);assert.equal(cents("0,01"),1);assert.equal(cents("-2,00"),null);assert.equal(cents("1,999"),null);});
test("same stable ID rejects duplicate, different IDs allow equal bills",()=>{let p=parseFinanceCsv("id;descrição;valor;vencimento\n1;A;10,00;01/01/2027\n2;A;10,00;01/01/2027\n1;B;20,00;02/01/2027");assert.equal(p.items.length,2);assert.equal(p.errors.length,1);});
test("missing columns",()=>assert.throws(()=>parseFinanceCsv("a;b\n1;2")));
test("status boundary",()=>{assert.equal(dueStatus("2027-01-08",null,"2027-01-01"),"soon");assert.equal(dueStatus("2027-01-09",null,"2027-01-01"),"open");assert.equal(dueStatus("2026-12-31",null,"2027-01-01"),"late");assert.equal(dueStatus("2026-12-31",true,"2027-01-01"),"paid");});

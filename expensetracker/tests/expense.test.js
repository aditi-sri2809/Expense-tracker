import test from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import { Expense } from "../backened/models/expense.models.js";
import { validateExpense,updateExpense,removeExpense,markAsDoneOrUndone,getAllExpense } from "../backened/database/controllers/expense.controller.js";
import { isAuthenticated } from "../backened/middleware/isAuthenticated.js";
const id="507f191e810c19729de860ea", owner="507f191e810c19729de860eb";
const res=()=>({code:200,body:null,status(n){this.code=n;return this;},json(data){this.body=data;return this;}});
const next=error=>{if(error)throw error;};
test("validates and normalizes expense details",()=>{
 assert.deepEqual(validateExpense({description:" Lunch ",amount:"12.50",category:"Food"}),{description:"Lunch",amount:12.5,category:"food"});
 for(const amount of [0,-1,Infinity,"abc",["5"],true]) assert.throws(()=>validateExpense({description:"A",category:"food",amount}));
 assert.throws(()=>validateExpense({description:"A",category:"food",amount:5,date:"2026-02-30"}));
});
test("update refuses expenses owned by another user",async t=>{
 let query;t.mock.method(Expense,"findOneAndUpdate",async q=>{query=q;return null;});
 const response=res();
 await updateExpense({params:{id},userId:owner,body:{description:"A",amount:10,category:"food"}},response,next);
 assert.deepEqual(query,{_id:id,userId:owner});assert.equal(response.code,404);
});
test("delete is scoped to authenticated owner",async t=>{
 let query;t.mock.method(Expense,"findOneAndDelete",async q=>{query=q;return null;});
 const response=res();await removeExpense({params:{id},userId:owner},response,next);
 assert.deepEqual(query,{_id:id,userId:owner});assert.equal(response.code,404);
});
test("payment status is explicit and owner scoped",async t=>{
 let args;t.mock.method(Expense,"findOneAndUpdate",async(...a)=>{args=a;return {_id:id,done:true};});
 const response=res();await markAsDoneOrUndone({params:{id},userId:owner,body:{done:true}},response,next);
 assert.deepEqual(args[0],{_id:id,userId:owner});assert.deepEqual(args[1],{done:true});assert.equal(response.body.expense.done,true);
});
test("list query is scoped and treats category literally",async t=>{
 let query;t.mock.method(Expense,"find",q=>{query=q;return {sort(){return this;},async lean(){return [];}};});
 const response=res();await getAllExpense({query:{category:".*",done:"done"},userId:owner},response,next);
 assert.deepEqual(query,{userId:owner,category:".*",done:true});assert.deepEqual(response.body.expense,[]);
});
test("authentication validates JWT and rejects absent or invalid cookies",()=>{
 process.env.SECRET_KEY="test-secret-only-do-not-use-in-production";
 const token=jwt.sign({userId:owner},process.env.SECRET_KEY), req={cookies:{token}}, response=res();
 let called=false;isAuthenticated(req,response,()=>{called=true;});assert.equal(called,true);assert.equal(req.userId,owner);
 const invalid=res();isAuthenticated({cookies:{}},invalid,()=>assert.fail("must reject"));assert.equal(invalid.code,401);
});

test("accepts the MongoDB Atlas Marketplace variable and isolates the database",async ()=>{
 const {mongoConfig}=await import("../backened/database/db.js");
 assert.equal(mongoConfig({MONGODB_URI:"mongodb://localhost"}).options.dbName,"expense_tracker");
 assert.equal(mongoConfig({MONGO_URI:"mongodb://localhost/existing"}).uri,"mongodb://localhost/existing");
 assert.equal(mongoConfig({MONGO_URI:"mongodb://localhost/existing"}).options.dbName,undefined);
 assert.throws(()=>mongoConfig({}));
});

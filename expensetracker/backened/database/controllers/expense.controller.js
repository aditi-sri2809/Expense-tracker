import mongoose from "mongoose";
import { Expense } from "../../models/expense.models.js";
const fail = (res, status, message) => res.status(status).json({ success: false, message });

export function validateExpense(body = {}) {
  const {description, amount, category, date} = body;
  const value = typeof amount === "number" || (typeof amount === "string" && amount.trim()) ? Number(amount) : NaN;
  if (typeof description !== "string" || !description.trim() || description.trim().length > 150) throw new Error("Enter a description of 1–150 characters.");
  if (!Number.isFinite(value) || value < .01 || value > 1e9) throw new Error("Enter a valid positive amount.");
  if (typeof category !== "string" || !category.trim() || category.trim().length > 40) throw new Error("Select a valid category.");
  const fields = { description: description.trim(), amount: Math.round(value * 100) / 100, category: category.trim().toLowerCase() };
  if (date !== undefined && date !== "") {
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("Choose a valid date.");
    const parsed = new Date(date + "T00:00:00.000Z");
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0,10) !== date) throw new Error("Choose a valid date.");
    fields.date = parsed;
  }
  return fields;
}

export async function addExpense(req,res,next) {
  let fields;
  try { fields = validateExpense(req.body); } catch (error) { return fail(res,400,error.message); }
  try {
    const expense = await Expense.create({ ...fields, userId: req.userId });
    res.status(201).json({ success:true, expense, message:"Expense added" });
  } catch(error) { next(error); }
}
export async function getAllExpense(req,res,next) {
  const { category, done } = req.query;
  if ((category && typeof category !== "string") || (done && typeof done !== "string")) return fail(res,400,"Invalid filters.");
  const query = { userId: req.userId };
  if (category && category !== "all") query.category = category.toLowerCase();
  if (done === "done" || done === "undone") query.done = done === "done";
  try { res.json({success:true, expense:await Expense.find(query).sort({createdAt:-1}).lean()}); }
  catch(error) { next(error); }
}
const ownerQuery = req => ({ _id:req.params.id, userId:req.userId });
const validId = req => mongoose.isValidObjectId(req.params.id);
export async function updateExpense(req,res,next) {
  if (!validId(req)) return fail(res,400,"Invalid expense ID.");
  let fields;
  try { fields=validateExpense(req.body); } catch(error) { return fail(res,400,error.message); }
  try {
    const expense=await Expense.findOneAndUpdate(ownerQuery(req),fields,{new:true,runValidators:true});
    if (!expense) return fail(res,404,"Expense not found.");
    res.json({success:true,expense,message:"Expense updated"});
  } catch(error) { next(error); }
}
export async function markAsDoneOrUndone(req,res,next) {
  if (!validId(req)) return fail(res,400,"Invalid expense ID.");
  if (typeof req.body?.done !== "boolean") return fail(res,400,"A boolean done status is required.");
  try {
    const expense=await Expense.findOneAndUpdate(ownerQuery(req),{done:req.body.done},{new:true,runValidators:true});
    if (!expense) return fail(res,404,"Expense not found.");
    res.json({success:true,expense,message:expense.done?"Marked as paid":"Marked as pending"});
  } catch(error) { next(error); }
}
export async function removeExpense(req,res,next) {
  if (!validId(req)) return fail(res,400,"Invalid expense ID.");
  try {
    const expense=await Expense.findOneAndDelete(ownerQuery(req));
    if (!expense) return fail(res,404,"Expense not found.");
    res.json({success:true,message:"Expense deleted"});
  } catch(error) { next(error); }
}

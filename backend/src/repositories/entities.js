import {query} from './db.js';
const fields={tasks:['title','description','category_id','status','priority','due_date'],categories:['name','color']};
export const list=(type,user)=>query(`SELECT * FROM ${type} WHERE user_id=? ORDER BY id DESC`,[user]);
export const get=(type,user,id)=>query(`SELECT * FROM ${type} WHERE user_id=? AND id=?`,[user,id]).then(r=>r[0]);
export const create=async(type,user,data)=>{const f=fields[type];const r=await query(`INSERT INTO ${type} (user_id,${f.join(',')}) VALUES (${Array(f.length+1).fill('?').join(',')})`,[user,...f.map(k=>data[k])]);return get(type,user,r.insertId)};
export const update=async(type,user,id,data)=>{const f=fields[type];await query(`UPDATE ${type} SET ${f.map(k=>k+'=?').join(',')} WHERE user_id=? AND id=?`,[...f.map(k=>data[k]),user,id]);return get(type,user,id)};
export const remove=(type,user,id)=>query(`DELETE FROM ${type} WHERE user_id=? AND id=?`,[user,id]);

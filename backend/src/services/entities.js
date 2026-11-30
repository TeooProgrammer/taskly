import * as repo from '../repositories/entities.js';import {HttpError} from '../middlewares/common.js';
export const list=repo.list;
export async function get(type,user,id){const row=await repo.get(type,user,id);if(!row)throw new HttpError(404,'Not found');return row}
async function check(type,user,data){if(type==='tasks'&&!await repo.get('categories',user,data.category_id))throw new HttpError(400,'Invalid category')}
export async function create(type,user,data){await check(type,user,data);return repo.create(type,user,data)}
export async function update(type,user,id,data){await get(type,user,id);await check(type,user,data);return repo.update(type,user,id,data)}
export async function remove(type,user,id){await get(type,user,id);await repo.remove(type,user,id)}

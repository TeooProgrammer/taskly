import {query} from './db.js';
export const find=email=>query('SELECT * FROM users WHERE email=?',[email]).then(r=>r[0]);
export const create=(name,email,hash,token)=>query('INSERT INTO users(name,email,password_hash,activation_hash,activation_expires) VALUES(?,?,?,?,DATE_ADD(UTC_TIMESTAMP(),INTERVAL 24 HOUR))',[name,email,hash,token]);
export const activate=token=>query('UPDATE users SET verified=TRUE,activation_hash=NULL,activation_expires=NULL WHERE activation_hash=? AND activation_expires>UTC_TIMESTAMP()',[token]);
export const renew=(id,token)=>query('UPDATE users SET activation_hash=?,activation_expires=DATE_ADD(UTC_TIMESTAMP(),INTERVAL 24 HOUR) WHERE id=? AND verified=FALSE',[token,id]);

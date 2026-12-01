import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import * as users from '../repositories/users.js';
import { HttpError } from '../middlewares/common.js';

const hash = t => crypto.createHash('sha256').update(t).digest('hex');
const token = () => crypto.randomBytes(32).toString('hex');

async function send(email, t) {
    const response = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        body: new URLSearchParams({
            client_id: process.env.GMAIL_CLIENT_ID,
            client_secret: process.env.GMAIL_CLIENT_SECRET,
            refresh_token: process.env.GMAIL_REFRESH_TOKEN,
            grant_type: 'refresh_token'
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error('Gmail OAuth: ' + JSON.stringify(data));
    }

    const url = new URL('/verify', process.env.FRONTEND_URL);
    url.searchParams.set('token', t);

    const mail = nodemailer.createTransport({
        streamTransport: true,
        buffer: true,
        newline: 'windows'
    });

    const message = await mail.sendMail({
        from: process.env.SMTP_FROM,
        to: email,
        subject: 'Taskly - Verify your email',
        text: 'Activate your account: ' + url.href
    });

    const result = await fetch(
        'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
        {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${data.access_token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                raw: message.message.toString('base64url')
            })
        }
    );

    if (!result.ok) {
        throw new Error('Gmail API: ' + await result.text());
    }
}

export async function register({ name, email, password }) {
    if (await users.find(email))
        throw new HttpError(409, 'Email already registered');

    const t = token();

    await users.create(
        name,
        email,
        await bcrypt.hash(password, 12),
        hash(t)
    );

    await send(email, t);
}

export async function resend({ email }) {
    const u = await users.find(email);

    if (u && !u.verified) {
        const t = token();
        await users.renew(u.id, hash(t));
        await send(email, t);
    }
}

export async function verify({ token: t }) {
    if (!(await users.activate(hash(t))).affectedRows)
        throw new HttpError(400, 'Invalid or expired activation link');
}

export async function login({ email, password }) {
    const u = await users.find(email);

    if (!u || !await bcrypt.compare(password, u.password_hash))
        throw new HttpError(401, 'Invalid credentials');

    if (!u.verified)
        throw new HttpError(403, 'Verify your email first');

    return {
        token: jwt.sign({}, process.env.JWT_SECRET, {
            subject: String(u.id),
            expiresIn: '2h',
            algorithm: 'HS256'
        }),
        user: {
            id: u.id,
            name: u.name,
            email: u.email
        }
    };
}
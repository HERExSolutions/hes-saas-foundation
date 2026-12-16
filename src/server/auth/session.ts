import crypto from "crypto";import { cookies } from "next/headers";import { DEMO_USERS, DemoUser } from "@/lib/mock-data";
const COOKIE="hes_session",sec=()=>process.env.HES_SESSION_SECRET||"dev-fallback-secret-32chars-minimum";
export function signSessionPayload(u:DemoUser){const p=Buffer.from(JSON.stringify(u)).toString("base64url");return p+"."+crypto.createHmac("sha256",sec()).update(p).digest("base64url")}
export function verifySessionToken(t?:string):DemoUser|null{if(!t)return null;const[p,s]=t.split(".");if(!p||!s||s!==crypto.createHmac("sha256",sec()).update(p).digest("base64url"))return null;try{const u=JSON.parse(Buffer.from(p,"base64url").toString("utf8"));return DEMO_USERS.find(x=>x.id===u.id)||null}catch{return null}}
export async function getCurrentSession(){return verifySessionToken((await cookies()).get(COOKIE)?.value)}
export async function setSessionCookie(u:DemoUser){(await cookies()).set(COOKIE,signSessionPayload(u),{httpOnly:true,sameSite:"lax",path:"/",maxAge:28800})}
export async function clearSessionCookie(){(await cookies()).delete(COOKIE)}
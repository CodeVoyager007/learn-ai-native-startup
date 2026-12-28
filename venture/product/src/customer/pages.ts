/** The signed-in app and the approval page: one small page. Data is only ever set as text. */
import { SCREEN_CSS, SIGNED_PAGE_SCRIPT } from "../screens/screens.generated.ts";

const STYLE = `
:root{color-scheme:light dark}*{box-sizing:border-box}
body{font:16px/1.5 system-ui,sans-serif;max-width:46rem;margin:0 auto;padding:1rem}
section{border:1px solid #8886;border-radius:.5rem;padding:1rem;margin:1rem 0}
h1{font-size:1.4rem}h2{font-size:1.1rem;margin:0 0 .5rem}
input,select,button{font:inherit;padding:.5rem;margin:.2rem 0;max-width:100%}
label{display:block;margin:.4rem 0}label input,label select{display:block;width:100%}
button{cursor:pointer;margin-right:.5rem}.check{outline:2px solid #c60}
.note{min-height:1.5rem;font-weight:600;white-space:pre-wrap}ul{padding-left:1.2rem}`;

const SCRIPT = `
const main=document.querySelector("main"),note=document.querySelector(".note"),query=new URLSearchParams(location.search);
const say=(text)=>{note.textContent=text||""};
function el(tag,props,...kids){const e=Object.assign(document.createElement(tag),props||{});e.append(...kids);return e}
async function call(path,body){
  const r=await fetch(path,body===undefined?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
  const data=await r.json().catch(()=>({}));
  if(!r.ok)throw Object.assign(new Error(data.error||data.message||"That did not work."),{status:r.status});
  return data;
}
const api=(path,body)=>call("/api/v1"+path,body);
function button(text,run){const b=el("button",{type:"button",textContent:text});b.onclick=async()=>{b.disabled=true;say("");try{await run()}catch(e){say(e.message)}finally{b.disabled=false}};return b}
function form(fields,text,run){
  const f=el("form"),inputs={};
  for(const [name,label,props,options] of fields){
    const i=options?el("select",{},...options.map(o=>el("option",{value:o,textContent:o}))):el("input",Object.assign({required:true},props));
    inputs[name]=i;f.append(el("label",{textContent:label},i));
  }
  const b=el("button",{textContent:text});f.append(b);
  f.onsubmit=async(e)=>{e.preventDefault();b.disabled=true;say("");try{await run(Object.fromEntries(Object.entries(inputs).map(([k,i])=>[k,i.value])))}catch(x){say(x.message)}finally{b.disabled=false}};
  return f;
}
const box=(title,...kids)=>el("section",{},el("h2",{textContent:title}),...kids);
const list=(items)=>el("ul",{},...items.map(i=>el("li",{},...[].concat(i))));

// An AI app that wants to connect sends the person here with a signed question in the address.
const asking=query.has("sig")?{oauth_query:location.search.slice(1)}:{};
const signedIn=(r)=>{if(r.redirect&&r.url)location.assign(r.url);else start()};
async function connect(){
  const me=await api("/me").catch(e=>{if(e.status===403)throw new Error("Set up or join your shop in the app first, then connect again.");throw e});
  const app=await call("/api/auth/oauth2/public-client?client_id="+encodeURIComponent(query.get("client_id")||""));
  let host="an address we could not read";try{host=new URL(query.get("redirect_uri")).host}catch{}
  const answer=async(accept)=>{location.assign((await call("/api/auth/oauth2/consent",Object.assign({accept},asking))).url)};
  main.replaceChildren(box("Connect an AI app?",
    el("p",{textContent:"An app that calls itself “"+(app.client_name||"no name")+"” wants to connect. It will send you back to "+host+"."}),
    el("p",{textContent:"You are signed in as "+me.name+", "+me.role+" of "+me.company+"."}),
    list([me.role==="viewer"?"It can read your expiring stock and its value.":"It can read your expiring stock, its value, and what is waiting for approval.","It can search your shop's documents and show the lines it finds.","It can see the names of the people who may approve in your shop.","It can make return drafts.","It cannot approve anything. You do that on our own page."]),
    el("p",{textContent:"What it reads goes to that AI app's company. Say no if you did not start this."}),
    button("Allow",()=>answer(true)),button("No",()=>answer(false))));
}
function signIn(){
  const email=["email","Email",{type:"email",autocomplete:"email"}];
  main.replaceChildren(
    box("Sign in",form([email,["password","Password",{type:"password",autocomplete:"current-password"}]],"Sign in",async v=>signedIn(await call("/api/auth/sign-in/email",Object.assign(v,asking))))),
    box("New here?",form([["name","Your name",{autocomplete:"name"}],email,["password","Password, at least 10 characters",{type:"password",minLength:10,autocomplete:"new-password"}]],"Create account",async v=>signedIn(await call("/api/auth/sign-up/email",Object.assign(v,asking))))));
}
function noCompany(){
  const invite=query.get("invite");
  main.replaceChildren(invite
    ?box("You are invited to a shop",button("Join the shop",async()=>{await api("/invitations/accept",{invitationId:invite});history.replaceState(null,"","/app");query.delete("invite");start()}))
    :box("Set up your shop",form([["name","Shop name, as it is printed on your bills",{maxLength:100}]],"Create shop",async v=>{await api("/company",v);start()})),signOut());
}
const signOutOthers=()=>button("Sign out my other devices",async()=>{await call("/api/auth/revoke-other-sessions",{});say("Your other devices are signed out.")});
const signOut=()=>button("Sign out",async()=>{await call("/api/auth/sign-out",{});location.assign("/app")});

async function home(me){
  main.replaceChildren(el("p",{textContent:me.company+" · "+me.name+" · "+me.role}));
  const add=(e)=>main.append(e);
  const stock=await api("/expiring-stock");
  const row=i=>i.medicine+", batch "+i.batch+", "+i.quantity+" pcs, expires "+i.expiry+", Rs "+i.lineValuePkr;
  add(box("Expires within "+stock.withinDays+" days",stock.items.length?list(stock.items.map(row)):el("p",{textContent:"Nothing."}),
    ...(stock.notForSale.length?[el("h2",{textContent:"Expired, not for sale"}),list(stock.notForSale.map(row))]:[])));
  if(me.role!=="viewer"){
    const {approvals}=await api("/approvals");
    add(box("Waiting for approval",approvals.length?list(approvals.map(a=>[a.title+" ",me.role==="reviewer"&&a.sentByYou?"(you sent this, so the owner decides)":button("Check it",async()=>{location.assign((await api("/approvals/"+a.proposalId+"/link",{})).url)})])):el("p",{textContent:"Nothing."})));
    const found=el("div");
    add(box("Monthly return drafts",button("Show drafts",async()=>{const {drafts}=await api("/return-drafts",{});found.replaceChildren(drafts.length?list(drafts.map(d=>el("a",{href:d.url,textContent:(d.distributor||"Distributor not known")+", "+d.batches+" batches"}))):el("p",{textContent:"No drafts are waiting."}))}),
      ...(me.role==="owner"?[button("Prepare this month's drafts",async()=>{const r=await api("/expiry-run",{});say("Started for "+r.period+". The drafts show here in a minute.")})]:[]),found));
  }
  const code=el("p");
  add(box("WhatsApp",el("p",{textContent:!me.whatsapp?"WhatsApp is not set up yet.":me.phoneEnding?"Linked to the number ending "+me.phoneEnding+".":"No number is linked."}),
    ...(me.whatsapp?[button("Link my number",async()=>{const r=await api("/whatsapp/link-code",{});code.textContent="From your phone, send this to our WhatsApp number within 10 minutes: LINK "+r.code+". By sending it you agree to get messages about your shop. Send STOP at any time to end them."})]:[]),
    ...(me.phoneEnding?[button("Unlink",async()=>{await api("/whatsapp/unlink",{});start()})]:[]),code));
  if(me.role==="owner"){
    const {members}=await api("/members"),roles=["viewer","reviewer","owner"],link=el("p");
    add(box("People",list(members.map(m=>[m.name+" ("+m.email+"), "+m.role+" ",...(m.email===me.email?[]:[...roles.filter(r=>r!==m.role).map(role=>button("Make "+role,async()=>{await api("/members/role",{userId:m.userId,role});start()})),button("Remove",async()=>{if(confirm("Remove "+m.name+"?")){await api("/members/remove",{userId:m.userId});start()}})])])),
      form([["email","Invite by email",{type:"email"}],["role","Role",null,roles]],"Make invitation link",async v=>{link.textContent="Send them this link: "+(await api("/invitations",v)).url}),link));
    const review=await api("/access-review"),done="Access checked for "+review.period+".",checked=el("p",{textContent:done});
    add(box("Who has access, this month's check",...(review.confirmedAt?[checked]:[list(review.people.map(p=>p.name+", "+p.role)),el("p",{textContent:"Are these the right people, with the right roles? If not, change them under People first."}),
      button("Yes, this is right",async()=>{await api("/access-review/confirm",{people:review.people.map(({userId,role})=>({userId,role}))});start()})])));
    const history=el("div"),when=t=>new Date(t).toLocaleString();
    add(box("Who did what",button("Show",async()=>{const {access,records}=await api("/access-log");history.replaceChildren(
      el("h2",{textContent:"Signing in and access"}),list(access.map(a=>when(a.at)+": "+(a.who||"Done outside the app")+", "+a.action.replaceAll("_"," ")+(a.whom?", "+a.whom:"")+(a.detail?" ("+a.detail+")":""))),
      el("h2",{textContent:"Bills, stock and returns"}),list(records.map(r=>when(r.at)+": "+r.who+", "+r.op.replaceAll("_"," ")+", "+(r.outcome==="DENY"?"refused":"allowed")+(r.bill?", bill "+(r.bill.invoiceNumber||"without a number")+" from "+(r.bill.distributor||"an unnamed distributor"):""))))}),history));
    const {documents}=await api("/documents"),title=el("input",{maxLength:100}),text=el("textarea",{rows:8,maxLength:50000}),from=el("input",{type:"date"}),
      older=el("select",{},el("option",{value:"",textContent:"Choose"}),el("option",{value:"none",textContent:"No, it is new"}),...documents.filter(d=>d.place!=="replaced").map(d=>el("option",{value:d.documentId,textContent:"Yes, it replaces "+d.title})));
    add(box("Documents to ask about",el("p",{textContent:"Add a distributor's return policy or your house rules. Then anyone in the shop can ask about them. Leave out people's names."}),
      list(documents.map(d=>[d.title+", "+({replaced:"replaced, kept for your records","starts later":"starts on "+d.appliesFrom,"in search":d.appliesFrom?"in use since "+d.appliesFrom:"in use, start date not given"}[d.place]||d.place)+" ",button("Remove",async()=>{if(confirm("Delete "+d.title+" for good? If it replaced an older one, that one is used again.")){await api("/documents/remove",{documentId:d.documentId});start()}})])),
      el("label",{},"Name",title),el("label",{},"The text",text),el("label",{},"Does this replace an older one?",older),el("label",{},"From what date does it apply? Leave it empty if you don't know.",from),
      button("Add it",async()=>{if(!older.value){say("Please choose whether this replaces an older one.");return}const r=await api("/documents",{title:title.value,text:text.value,replaces:older.value==="none"?null:older.value,appliesFrom:from.value||null});if(r.status==="already there"){say("This document is already there. To change its date, remove it and add it again.");return}start()})));
    const {keys}=await api("/api-keys"),fresh=el("p");
    add(box("Keys for your own software",el("p",{textContent:"A key lets your software read your expiring stock. It can't change anything. Give each program its own key."}),
      list(keys.map(k=>k.revoked?k.name+", stopped":[k.name+(k.lastUsedAt?", last used "+when(k.lastUsedAt):", not used yet")+" ",button("Stop",async()=>{await api("/api-keys/revoke",{keyId:k.keyId});start()})])),
      form([["name","What will use it",{maxLength:100}]],"Make a key",async v=>{const made=await api("/api-keys",v);fresh.textContent="Copy this key now. It is shown only once: "+made.secret}),fresh));
    add(box("Shop name",form([["name","Name, as it is printed on your bills",{value:me.company,maxLength:100}]],"Save",async v=>{await api("/settings",v);start()})));
  }
  add(box("Lost a phone?",signOutOthers(),el("p",{textContent:"If WhatsApp was linked on it, unlink that number above too."})));
  add(signOut());
}

async function approval(token){
  const {view,marks}=await api("/approvals/open",{token});
  const done=async(body)=>{const r=await api("/approvals/decide",Object.assign({token},body));main.replaceChildren(el("p",{className:"note",textContent:r.message||(r.status==="approved"?"Approved.":"Rejected. Nothing was recorded.")}),el("a",{href:"/app",textContent:"Back to the app"}))};
  const reject=button("Reject",()=>done({decision:"reject"}));
  if(view.returnLine){
    const n=el("input",{type:"number",min:1,value:view.returnLine.quantity});
    return main.replaceChildren(box("Return batch "+view.returnLine.batch,el("label",{textContent:"Quantity"},n),button("Approve",()=>done({decision:"approve",returnQuantity:Number(n.value)})),reject));
  }
  // The bill itself is the same React screen people see in Claude and ChatGPT (src/screens/).
  billScreen.showBill(main,{bill:view.bill,marks,onDecide:done});
}

async function start(){
  try{
    if(location.pathname==="/connect")return await connect();
    if(location.pathname==="/app"&&query.has("sig"))return signIn();
    const me=await api("/me");
    const next=query.get("next");
    if(next&&/^\\/(approvals|expiry-return\\/review)\\?token=[\\w.~%-]+$/.test(next))return location.replace(next);
    const token=location.pathname==="/approvals"&&query.get("token");
    await (token?approval(token):home(me));
  }catch(e){
    if(e.status===401)return signIn();
    if(e.status===403&&location.pathname==="/app")return noCompany();
    main.replaceChildren(el("a",{href:"/app",textContent:"Go to the app"}));say(e.message);
  }
}
start();`;

/** The approval page also carries the bill screen, which the other pages do not need. */
export function appPage(withBillScreen = false): Response {
  const nonce = crypto.randomUUID();
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Expiry tracking</title><style nonce="${nonce}">${STYLE}${withBillScreen ? SCREEN_CSS : ""}</style>
<h1>Expiry tracking</h1><p class="note" role="status"></p><main>Loading…</main>${withBillScreen ? `<script nonce="${nonce}">${SIGNED_PAGE_SCRIPT}</script>` : ""}<script nonce="${nonce}">${SCRIPT}</script></html>`,
    {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        // The address can hold an approval link, so it never leaves this site.
        "referrer-policy": "same-origin",
        "x-content-type-options": "nosniff",
        "content-security-policy":
          `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'nonce-${nonce}'; connect-src 'self'; ` +
          "form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
      },
    },
  );
}

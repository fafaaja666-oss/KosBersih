"use client";
import { useMemo, useState } from "react";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/utils";
import { Send } from "lucide-react";

export default function AdminChatPage() {
  const user = useCurrentUser();
  const allConvs = useAppStore((s) => s.conversations);
  const convs = useMemo(() => allConvs.filter((c) => c.participantIds.includes(user?.id || "")), [allConvs, user?.id]);
  const users = useAppStore((s) => s.users);
  const messages = useAppStore((s) => s.messages);
  const sendMessage = useAppStore((s) => s.sendMessage);
  const markRead = useAppStore((s) => s.markConversationRead);
  const [selected, setSelected] = useState<string | null>(null);
  const [text, setText] = useState("");
  const active = selected ?? convs[0]?.id ?? null;
  const activeConv = useMemo(() => convs.find(c=>c.id===active), [convs, active]);
  const thread = useMemo(() => messages.filter(m=>m.conversationId===active).sort((a,b)=>a.createdAt.localeCompare(b.createdAt)), [messages, active]);
  const other = (c: { participantIds: string[] }) => users.find(u=>c.participantIds.find((p:string)=>p!==user?.id)===u.id);
  const send = ()=>{ if(!user||!active||!text.trim()) return; sendMessage(active,user.id,text.trim()); setText(""); };
  const openConv = (id: string) => { setSelected(id); if (user) markRead(id, user.id); };
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Chat</h1><p className="text-sm text-slate-500 mt-1">Pantau dan balas percakapan pelanggan/petugas.</p></div>
      <div className="grid gap-4 lg:grid-cols-3 min-h-[560px]">
        <Card><CardContent className="p-3">{convs.map(c=>{ const o=other(c); return <button key={c.id} onClick={()=>openConv(c.id)} className={`w-full text-left rounded-xl p-3 mb-1 ${active===c.id?"bg-primary-50":"hover:bg-slate-50"}`}><div className="flex justify-between"><span className="font-medium text-sm">{o?.name||"User"}</span>{c.unreadBy.includes(user?.id||"")&&<span className="h-2 w-2 rounded-full bg-primary mt-1.5"/>}</div><div className="text-xs text-slate-500 truncate">{c.lastMessage||"Mulai percakapan"}</div></button>; })}{convs.length===0&&<p className="p-4 text-sm text-slate-500">Belum ada percakapan.</p>}</CardContent></Card>
        <Card className="lg:col-span-2 flex flex-col"><CardContent className="p-0 flex flex-col min-h-[560px]">
          <div className="border-b p-4 font-medium">{activeConv?other(activeConv)?.name:"Pilih percakapan"}</div>
          <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-slate-50/50">{thread.map(m=>{ const mine=m.senderId===user?.id; return <div key={m.id} className={`flex ${mine?"justify-end":"justify-start"}`}><div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${mine?"bg-primary text-white":"bg-white border"}`}><div>{m.text}</div><div className={`text-[10px] mt-1 ${mine?"text-emerald-100":"text-slate-400"}`}>{formatDateTime(m.createdAt)}</div></div></div>; })}</div>
          <div className="p-3 border-t flex gap-2"><Input value={text} onChange={e=>setText(e.target.value)} placeholder="Tulis pesan..." onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();send();}}}/><Button onClick={send} disabled={!active}><Send size={16}/></Button></div>
        </CardContent></Card>
      </div>
    </div>
  );
}

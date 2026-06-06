
"use client";
import Link from "next/link";
export default function Dashboard(){
 return <main className="p-8"><h1 className="text-3xl font-bold">Dashboard</h1>
 <p>Welcome to Book Heaven</p>
 <div className="mt-4"><Link href="/books" className="underline">View Book Menu</Link></div>
 </main>
}

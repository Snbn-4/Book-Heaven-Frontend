
const books=[
{id:1,title:"The Alchemist",author:"Paulo Coelho"},
{id:2,title:"Atomic Habits",author:"James Clear"},
{id:3,title:"Rich Dad Poor Dad",author:"Robert Kiyosaki"}
];
export default function Books(){
 return <main className="p-8"><h1 className="text-3xl font-bold mb-4">Book Menu</h1>
 <div>{books.map(b=><div key={b.id} className="border p-3 mb-2 rounded"><h2>{b.title}</h2><p>{b.author}</p></div>)}</div></main>
}

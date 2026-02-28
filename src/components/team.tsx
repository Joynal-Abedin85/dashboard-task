const team = [
{ name:"Alexandra", role:"Working on GitHub Repo" },
{ name:"Edwin", role:"User Authentication" },
{ name:"Isaac", role:"Filter Functionality" },
{ name:"David", role:"Homepage Layout" }
]

export default function Team(){

return(

<div className="bg-white p-6 rounded-xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)]">

<div className="flex justify-between mb-4">

<h3 className="font-semibold">Team Collaboration</h3>

<button className="text-sm border px-3 py-1 rounded">
Add Member
</button>

</div>

<div className="space-y-4">

{team.map((t,i)=>(
<div key={i} className="flex items-center gap-3">

<img
src={`https://i.pravatar.cc/40?img=${i+10}`}
className="w-8 h-8 rounded-full"
/>

<div>

<p className="text-sm font-medium">{t.name}</p>

<p className="text-xs text-gray-400">{t.role}</p>

</div>

</div>
))}

</div>

</div>

)

}
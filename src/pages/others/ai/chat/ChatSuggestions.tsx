type Props={
    onSelect:(text:string)=>void
}

const suggestions=[
    "architecture in japan",
    "berlin architecture",
    "asian editions",
    "scandinavian minimalism",
    "modern brutalism",
    "italian renaissance"
]

export default function ChatSuggestions({onSelect}:Props){

    return(

        <div className="px-4 pb-2 text-xs opacity-70">

            Try asking:

            <div className="flex flex-wrap gap-2 mt-1">

                {suggestions.map(s=>(
                    <button
                        key={s}
                        onClick={()=>onSelect(s)}
                        className="border px-2 py-1 rounded hover:bg-black hover:text-white transition"
                    >
                        {s}
                    </button>
                ))}

            </div>

        </div>

    )

}
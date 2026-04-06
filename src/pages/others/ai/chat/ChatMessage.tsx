type Props={
    role:"user"|"bot"
    text:string
}

export default function ChatMessage({role,text}:Props){

    return(

        <div className={`text-sm ${role==="user"?"text-right":"text-left"}`}>

            <div
                className={`inline-block px-3 py-2 rounded-lg ${
                    role==="user"
                        ?"bg-black text-white"
                        :"bg-neutral-200"
                }`}
            >

                <div className="whitespace-pre-line">
                    {text}
                </div>

            </div>

        </div>

    )

}

import Button from "../buttons/Button.tsx"
import { contactContent } from "../../ts/contactContent.ts"

export default function Contact() {
    return (
        <section className="bg-white text-[#181816]">

            <div className="mx-auto max-w-[1120px] px-5 pb-14 pt-8 sm:px-6 md:px-7">

                {/* HEADER */}

                <div className="max-w-[720px]">

                    <h1 className="text-[48px] sm:text-[58px] md:text-[66px]">
                        {contactContent.header.title}
                    </h1>

                    <p className="hero !mt-4 !max-w-[620px] text-[15px] leading-[1.65] text-black/65">
                        {contactContent.header.description}
                    </p>

                </div>


                {/* FORM AREA */}

                <div className="mt-10 border-t border-black/10 pt-8">

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-[210px_minmax(0,1fr)]">

                        {/* LEFT */}

                        <div>

                            <div className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                                {contactContent.introduction.label}
                            </div>

                            <h2 className="!mt-2 !mb-0 text-[26px]">
                                {contactContent.introduction.title}
                            </h2>

                            <p className="!mt-3 !mb-0 !max-w-[180px] text-[11px] leading-[1.65] text-black/50">
                                {contactContent.introduction.description}
                            </p>

                        </div>


                        {/* FORM */}

                        <form
                            action={contactContent.form.action}
                            method="POST"
                            className="max-w-[650px]"
                        >

                            {contactContent.form.fields.map((field, index) => (

                                <div
                                    key={field.name}
                                    className={
                                        index === 0
                                            ? "relative"
                                            : "relative mt-7"
                                    }
                                >

                                    {field.type === "textarea" ? (

                                        <textarea
                                            id={`contact-${field.name}`}
                                            name={field.name}
                                            rows={5}
                                            required={field.required}
                                            placeholder=" "
                                            className="
                                                peer
                                                w-full
                                                resize-none
                                                border-b
                                                border-black/15
                                                bg-transparent
                                                px-0
                                                pb-3
                                                pt-5
                                                text-[13px]
                                                leading-[1.7]
                                                text-[#181816]
                                                outline-none
                                                transition-colors
                                                focus:border-black/60
                                            "
                                        />

                                    ) : (

                                        <input
                                            id={`contact-${field.name}`}
                                            type={field.type}
                                            name={field.name}
                                            required={field.required}
                                            placeholder=" "
                                            className="
                                                peer
                                                w-full
                                                border-b
                                                border-black/15
                                                bg-transparent
                                                px-0
                                                pb-3
                                                pt-5
                                                text-[13px]
                                                text-[#181816]
                                                outline-none
                                                transition-colors
                                                focus:border-black/60
                                            "
                                        />

                                    )}

                                    <label
                                        htmlFor={`contact-${field.name}`}
                                        className="
                                            pointer-events-none
                                            absolute
                                            left-0
                                            top-5
                                            text-[13px]
                                            text-black/45
                                            transition-all

                                            peer-focus:top-0
                                            peer-focus:text-[9px]
                                            peer-focus:uppercase
                                            peer-focus:tracking-[0.18em]

                                            peer-not-placeholder-shown:top-0
                                            peer-not-placeholder-shown:text-[9px]
                                            peer-not-placeholder-shown:uppercase
                                            peer-not-placeholder-shown:tracking-[0.18em]
                                        "
                                    >
                                        {field.label}
                                    </label>

                                </div>

                            ))}


                            {/* BUTTON */}

                            <div className="mt-7">
                                <Button type="submit">
                                    {contactContent.form.submitText}
                                </Button>
                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </section>
    )
}

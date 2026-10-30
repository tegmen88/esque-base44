
export const contactContent = {
    header: {
        title: "Contact",
        description:
            "For editorial inquiries, image licensing, collaborations or general questions about Ésque, please use the form below.",
    },

    introduction: {
        label: "Message",
        title: "Write to Ésque",
        description:
            "Editorial, licensing, collaborations and general inquiries.",
    },

    form: {
        action: "https://formspree.io/f/xnppbzne",

        fields: [
            {
                name: "name",
                label: "Name",
                type: "text",
                required: true,
            },
            {
                name: "email",
                label: "Email",
                type: "email",
                required: true,
            },
            {
                name: "message",
                label: "Message",
                type: "textarea",
                required: true,
            },
        ],

        submitText: "Send Message",
    },
}

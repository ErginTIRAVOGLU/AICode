// TODO : Sil
export const EmptyBorder = {
    topLeft: "",
    topRight: "",
    bottomLeft: "",
    bottomRight: "",
    vertical: "",
    horizontal: "",
    bottomT: "",
    topT: "",
    leftT: "",
    rightT: "",
    cross: ""
}

const SplitBorder = {
    border: ["left" as const, "right" as const],
    customBorderChars:{
        ...EmptyBorder,
        vertical: "┃",
        bottomLeft: "❙"
    }
}

export default SplitBorder
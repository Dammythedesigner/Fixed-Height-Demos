import { useState } from "react"
import ButtonHeightDemo from "./ButtonHeightDemo"
import GroupHeaderDemo from "./GroupHeaderDemo"
import InputTagsDemo from "./InputTagsDemo"

const DEMOS = [
    { id: "button", label: "Button height consistency", component: ButtonHeightDemo },
    { id: "header", label: "Header height consistency", component: GroupHeaderDemo },
    { id: "input",  label: "Input height consistency",  component: InputTagsDemo  },
]

const easing = "cubic-bezier(0.32, 0.72, 0, 1)"

export default function App() {
    const [active, setActive] = useState("button")
    const Demo = DEMOS.find((d) => d.id === active).component

    return (
        <div style={{ width: "100%", minHeight: "100vh", backgroundColor: "#F5F5F5", display: "flex", flexDirection: "column", fontFamily: "'Schibsted Grotesk', sans-serif", boxSizing: "border-box" }}>
            <style>{`@import url('https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700&display=swap'); * { box-sizing: border-box; margin: 0; padding: 0; }`}</style>

            {/* Nav */}
            <div style={{ display: "flex", justifyContent: "center", padding: "20px 16px 0", gap: 6, flexWrap: "wrap" }}>
                {DEMOS.map((d) => (
                    <div
                        key={d.id}
                        onClick={() => setActive(d.id)}
                        style={{
                            height: 34,
                            padding: "0 14px",
                            borderRadius: 999,
                            display: "inline-flex",
                            alignItems: "center",
                            fontSize: 12,
                            fontWeight: 500,
                            fontFamily: "'Schibsted Grotesk', sans-serif",
                            cursor: "pointer",
                            userSelect: "none",
                            backgroundColor: active === d.id ? "#0F0F0F" : "rgba(118,118,128,0.10)",
                            color: active === d.id ? "white" : "#364153",
                            transition: `background-color 0.2s ${easing}, color 0.2s ${easing}`,
                        }}
                    >
                        {d.label}
                    </div>
                ))}
            </div>

            {/* Demo */}
            <div style={{ flex: 1 }}>
                <Demo />
            </div>
        </div>
    )
}

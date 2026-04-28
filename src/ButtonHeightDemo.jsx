import { useState, useEffect } from "react"

const ArrowIcon = ({ color = "white", size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M10.2127 4.06281C10.0755 4.12206 9.90523 4.28331 9.83173 4.42206C9.74623 4.58331 9.74098 4.91631 9.82123 5.07006C9.85123 5.12781 10.566 5.86656 11.4105 6.71256L12.945 8.25006H7.93272C2.29947 8.25006 2.72248 8.23281 2.47948 8.47506C2.40773 8.54239 2.35055 8.62372 2.31146 8.71401C2.27237 8.80431 2.2522 8.90166 2.2522 9.00006C2.2522 9.09845 2.27237 9.1958 2.31146 9.2861C2.35055 9.37639 2.40773 9.45772 2.47948 9.52506C2.72248 9.76731 2.29947 9.75006 7.93272 9.75006H12.945L11.4105 11.2876C10.566 12.1336 9.85123 12.8723 9.82123 12.9301C9.74098 13.0846 9.74622 13.4168 9.83247 13.5796C9.91722 13.7408 10.1197 13.9126 10.2735 13.9538C10.461 14.0048 10.7377 13.9711 10.8772 13.8818C11.0137 13.7933 15.3217 9.47931 15.4072 9.34506C15.4522 9.27456 15.465 9.19956 15.465 9.00006C15.465 8.77431 15.456 8.73156 15.3855 8.62506C15.3412 8.55906 14.3085 7.51056 13.0905 6.29481C10.6725 3.88356 10.8292 4.01931 10.47 4.02156C10.3826 4.02136 10.2957 4.03529 10.2127 4.06281Z" fill={color}/>
    </svg>
)

const SEGMENTS = ["Both", "Text", "Icon"]
const FIXED_HEIGHT = 34

export default function ButtonHeightDemo() {
    const [active, setActive] = useState("Both")
    const [outlineVisible, setOutlineVisible] = useState(false)

    useEffect(() => {
        if (active === "Text") {
            const t = setTimeout(() => setOutlineVisible(true), 420)
            return () => clearTimeout(t)
        } else {
            setOutlineVisible(false)
        }
    }, [active])

    const renderButtonContent = (variant) => {
        if (variant === "Both") {
            return (
                <>
                    <span style={{ padding: "0 4px", display: "inline-flex", alignItems: "center" }}>Continue</span>
                    <ArrowIcon color="white" />
                </>
            )
        }
        if (variant === "Text") {
            return <span style={{ padding: "0 4px", display: "inline-flex", alignItems: "center" }}>Continue</span>
        }
        if (variant === "Icon") {
            return <ArrowIcon color="white" />
        }
    }

    const isIcon = active === "Icon"
    const btnWidth = isIcon ? 34 : 129
    const unfixedHeight = active === "Text" ? 30 : 34

    const easing = "cubic-bezier(0.32, 0.72, 0, 1)"
    const duration = "0.4s"
    const transition = `width ${duration} ${easing}, height ${duration} ${easing}, padding ${duration} ${easing}`

    const pillStyle = {
        color: "white",
        borderRadius: 100,
        padding: isIcon ? 8 : "8px 20px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        cursor: "pointer",
        fontFamily: "'Schibsted Grotesk', sans-serif",
        fontSize: 14,
        fontWeight: 600,
        lineHeight: 1,
        boxSizing: "border-box",
        transition,
        userSelect: "none",
    }

    return (
        <div style={{ width: "100%", minHeight: "100vh", backgroundColor: "#F5F5F5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Schibsted Grotesk', sans-serif", gap: 48, padding: "40px 20px", boxSizing: "border-box" }}>

            {/* Buttons row */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: 40 }}>
                {/* Unfixed height — dark */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 129 }}>
                    <div style={{ height: FIXED_HEIGHT, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                        <div style={{ position: "absolute", top: 0, left: 0, width: 129, height: FIXED_HEIGHT, border: "1px dashed rgba(200,120,80,0.45)", borderRadius: 100, pointerEvents: "none", opacity: outlineVisible ? 1 : 0, transition: "opacity 0.2s ease-out" }} />
                        <div style={{ ...pillStyle, width: btnWidth, height: unfixedHeight, backgroundColor: "#0F0F0F" }}>
                            {renderButtonContent(active)}
                        </div>
                    </div>
                    <span style={{ marginTop: 10, fontSize: 11, color: "#B0B0B0", fontFamily: "'Schibsted Grotesk', sans-serif", fontVariantNumeric: "tabular-nums" }}>
                        h: {unfixedHeight}px
                    </span>
                </div>

                {/* Fixed height — green */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 129 }}>
                    <div style={{ height: FIXED_HEIGHT, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <div style={{ ...pillStyle, width: btnWidth, height: FIXED_HEIGHT, backgroundColor: "#06834C" }}>
                            {renderButtonContent(active)}
                        </div>
                    </div>
                    <span style={{ marginTop: 10, fontSize: 11, color: "#B0B0B0", fontFamily: "'Schibsted Grotesk', sans-serif", fontVariantNumeric: "tabular-nums" }}>
                        h: {FIXED_HEIGHT}px
                    </span>
                </div>
            </div>

            {/* Segmented control + subtitle */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                <div style={{ width: 250, height: 34, backgroundColor: "rgba(118,118,128,0.12)", borderRadius: 999, display: "flex", alignItems: "center", padding: 2, position: "relative", boxSizing: "border-box" }}>
                    <div style={{ position: "absolute", top: 2, left: 2 + SEGMENTS.indexOf(active) * ((250 - 4) / 3), width: (250 - 4) / 3, height: 34 - 4, backgroundColor: "white", borderRadius: 999, boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)", transition: `left 0.3s ${easing}` }} />
                    {SEGMENTS.map((seg) => (
                        <div key={seg} onClick={() => setActive(seg)} style={{ flex: 1, height: 34 - 4, background: "transparent", fontFamily: "'Schibsted Grotesk', sans-serif", fontSize: 12, fontWeight: 500, color: "#364153", cursor: "pointer", position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", userSelect: "none" }}>
                            {seg}
                        </div>
                    ))}
                </div>
                <p style={{ fontSize: 13, color: "#999", margin: 0, fontFamily: "'Schibsted Grotesk', sans-serif" }}>
                    Toggle between states to see the difference
                </p>
            </div>
        </div>
    )
}

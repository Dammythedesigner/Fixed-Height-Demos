import { useState } from "react"

const SettingsIcon = ({ size = 14, color = "#ADADAD" }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M5.81331 1.70725C5.66798 1.74192 5.15998 1.96125 4.88064 2.11058C4.39198 2.37058 3.71664 2.84992 3.58331 3.03125C3.49971 3.14627 3.4376 3.27546 3.39998 3.41258C3.38864 3.46325 3.37731 3.71525 3.37398 3.97258C3.36864 4.36258 3.35798 4.47259 3.30998 4.63525C3.10998 5.30992 2.72798 5.75392 2.05664 6.09192C1.81464 6.21325 1.62198 6.38992 1.53331 6.57059C1.27731 7.09459 1.27731 8.90525 1.53331 9.42925C1.62198 9.60992 1.81464 9.78659 2.05664 9.90792C2.72864 10.2459 3.11064 10.6906 3.30998 11.3646C3.35731 11.5266 3.36864 11.6406 3.37464 12.0326C3.38264 12.5473 3.39331 12.6273 3.47331 12.7859C3.56264 12.9619 3.62998 13.0373 3.86664 13.2259C4.36152 13.6146 4.90753 13.9334 5.48931 14.1733C5.99798 14.3806 6.26797 14.3653 6.66664 14.1059C7.13264 13.8026 7.52597 13.6759 7.99997 13.6759C8.47464 13.6759 8.84197 13.7939 9.32197 14.1006C9.73731 14.3659 9.99931 14.3819 10.5106 14.1733C11.1022 13.9277 11.6571 13.602 12.16 13.2053C12.3706 13.0366 12.4393 12.9586 12.5266 12.7859C12.6066 12.6273 12.6173 12.5473 12.6253 12.0326C12.6313 11.6406 12.6426 11.5266 12.69 11.3646C12.8893 10.6906 13.2713 10.2459 13.9433 9.90792C14.1853 9.78659 14.378 9.60992 14.4666 9.42925C14.7226 8.90658 14.7226 7.09325 14.4666 6.57059C14.378 6.38925 14.1853 6.21325 13.9433 6.09192C13.2813 5.75925 12.9 5.32392 12.7026 4.67459C12.6386 4.46325 12.6306 4.39392 12.626 3.97258C12.62 3.46525 12.608 3.37458 12.5266 3.21392C12.4393 3.04125 12.3706 2.96325 12.16 2.79458C11.6571 2.39789 11.1022 2.07217 10.5106 1.82658C9.99931 1.61792 9.73731 1.63392 9.32197 1.89925C8.84597 2.20325 8.45397 2.32858 7.98664 2.32592C7.52397 2.32258 7.15064 2.20125 6.67798 1.89925C6.36398 1.69925 6.09664 1.63992 5.81331 1.70725ZM8.38731 6.04125C8.77525 6.11843 9.1316 6.30891 9.41129 6.5886C9.69099 6.86829 9.88146 7.22464 9.95864 7.61258C10.2433 8.98792 8.98797 10.2433 7.61264 9.95858C7.22444 9.88199 6.86778 9.6917 6.58799 9.41191C6.30819 9.13212 6.11791 8.77545 6.04131 8.38725C5.79064 7.17592 6.73464 6.01525 7.98131 6.00192C8.09531 6.00059 8.27798 6.01859 8.38731 6.04125Z" fill={color}/>
    </svg>
)

const Avatar = ({ initials, color }) => (
    <div style={{ width: 26, height: 26, borderRadius: "50%", backgroundColor: color, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 10, fontWeight: 600, fontFamily: "'Schibsted Grotesk', sans-serif", flexShrink: 0, lineHeight: 1, letterSpacing: 0 }}>
        <span style={{ display: "block", lineHeight: 1, transform: "translateY(0.5px)" }}>{initials}</span>
    </div>
)

const MEMBERS = [
    { name: "Adaeze", initials: "AO", color: "#7C3AED" },
    { name: "Tomiwa", initials: "TA", color: "#EA580C" },
]

const VIEWS = ["Member", "Admin"]
const easing = "cubic-bezier(0.32, 0.72, 0, 1)"
const transition = `height 0.4s ${easing}`
const FIXED_HEADER_HEIGHT = 56

function GroupCard({ view, fixedHeader, label, cardWidth }) {
    const isAdmin = view === "Admin"
    const headerHeight = fixedHeader ? FIXED_HEADER_HEIGHT : isAdmin ? 56 : 44

    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: cardWidth, flexShrink: 0 }}>
            <span style={{ fontSize: 10, color: "#999", fontFamily: "'Schibsted Grotesk', sans-serif", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 500 }}>
                {label}
            </span>
            <div style={{ width: cardWidth, backgroundColor: "white", borderRadius: 12, border: "1px solid #E5E7EB", overflow: "hidden", boxSizing: "border-box" }}>
                <div style={{ height: headerHeight, padding: "0 12px", display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "#FAFAFA", borderBottom: "1px solid #F3F4F6", transition, boxSizing: "border-box" }}>
                    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 0 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: "#364153", lineHeight: 1.2, fontFamily: "'Schibsted Grotesk', sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Group A</span>
                        <span style={{ fontSize: 10, color: "#999", marginTop: 2, fontFamily: "'Schibsted Grotesk', sans-serif" }}>3 members</span>
                    </div>
                    {isAdmin && (
                        <div style={{ width: 26, height: 26, borderRadius: "50%", backgroundColor: "rgba(0,0,0,0.04)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                            <SettingsIcon size={14} color="#ADADAD" />
                        </div>
                    )}
                </div>
                <div style={{ padding: "4px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 12px" }}>
                        <Avatar initials="OA" color="#06834C" />
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 12, fontWeight: 500, color: "#4A5565", lineHeight: 1.2, fontFamily: "'Schibsted Grotesk', sans-serif" }}>You</div>
                            <div style={{ fontSize: 10, color: "#99A1AF", marginTop: 1, fontFamily: "'Schibsted Grotesk', sans-serif" }}>{isAdmin ? "Admin" : "Member"}</div>
                        </div>
                    </div>
                    {MEMBERS.map((m) => (
                        <div key={m.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 12px" }}>
                            <Avatar initials={m.initials} color={m.color} />
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontSize: 12, fontWeight: 500, color: "#4A5565", lineHeight: 1.2, fontFamily: "'Schibsted Grotesk', sans-serif" }}>{m.name}</div>
                                <div style={{ fontSize: 10, color: "#99A1AF", marginTop: 1, fontFamily: "'Schibsted Grotesk', sans-serif" }}>Member</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default function GroupHeaderDemo() {
    const [view, setView] = useState("Admin")
    const cardWidth = 145

    return (
        <div style={{ width: "100%", minHeight: "100vh", backgroundColor: "#F5F5F5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Schibsted Grotesk', sans-serif", gap: 24, padding: "24px 12px", boxSizing: "border-box" }}>

            <div style={{ display: "flex", flexDirection: "row", alignItems: "flex-start", gap: 12, flexWrap: "nowrap", justifyContent: "center", maxWidth: 310 }}>
                <GroupCard view={view} fixedHeader={false} label="Not fixed" cardWidth={cardWidth} />
                <GroupCard view={view} fixedHeader={true} label="Fixed height" cardWidth={cardWidth} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, maxWidth: 310 }}>
                <div style={{ width: 200, height: 34, backgroundColor: "rgba(118,118,128,0.12)", borderRadius: 999, display: "flex", alignItems: "center", padding: 2, position: "relative", boxSizing: "border-box" }}>
                    <div style={{ position: "absolute", top: 2, left: 2 + VIEWS.indexOf(view) * ((200 - 4) / 2), width: (200 - 4) / 2, height: 34 - 4, backgroundColor: "white", borderRadius: 999, boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)", transition: `left 0.3s ${easing}` }} />
                    {VIEWS.map((v) => (
                        <div key={v} onClick={() => setView(v)} style={{ flex: 1, height: 34 - 4, fontSize: 12, fontWeight: 500, color: "#364153", cursor: "pointer", position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", userSelect: "none", fontFamily: "'Schibsted Grotesk', sans-serif" }}>
                            {v} view
                        </div>
                    ))}
                </div>
                <p style={{ fontSize: 12, color: "#999", margin: 0, textAlign: "center", fontFamily: "'Schibsted Grotesk', sans-serif" }}>
                    Toggle to compare.
                </p>
            </div>
        </div>
    )
}

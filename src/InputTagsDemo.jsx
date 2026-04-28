import { useState } from "react"

const CloseIcon = ({ size = 9, color = "#99A1AF" }) => (
    <svg width={size} height={size} viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 2L8 8M8 2L2 8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
)

const PlusIcon = ({ size = 9, color = "#ADADAD" }) => (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 2.5V9.5M2.5 6H9.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
)

const AVAILABLE_TAGS = ["Lagos", "Remote", "Senior"]
const MAX_TAGS = 3
const easing = "cubic-bezier(0.32, 0.72, 0, 1)"

const FIELD_RADIUS = 10
const FIELD_PADDING = 6
const PILL_RADIUS = FIELD_RADIUS - FIELD_PADDING
const FIXED_HEIGHT = 34

function TagPill({ label, onRemove }) {
    return (
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, height: 22, padding: "0 8px", borderRadius: PILL_RADIUS, backgroundColor: "#F3F4F6", border: "1px solid #E5E7EB", fontSize: 11, fontWeight: 500, color: "#364153", fontFamily: "'Schibsted Grotesk', sans-serif", whiteSpace: "nowrap", flexShrink: 0 }}>
            <span style={{ lineHeight: 1 }}>{label}</span>
            <div onClick={onRemove} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 1, margin: -1 }}>
                <CloseIcon size={9} color="#99A1AF" />
            </div>
        </div>
    )
}

function InputField({ tags, onRemoveTag, fixed, label, fieldWidth }) {
    const currentHeight = fixed ? FIXED_HEIGHT : tags.length === 0 ? 28 : 34

    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch", gap: 8, width: fieldWidth }}>
            <span style={{ fontSize: 10, color: "#999", fontFamily: "'Schibsted Grotesk', sans-serif", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 500 }}>
                {label}
            </span>
            <div style={{ width: "100%", height: fixed ? FIXED_HEIGHT : "auto", backgroundColor: "white", borderRadius: FIELD_RADIUS, border: "1px solid #E5E7EB", padding: FIELD_PADDING, boxSizing: "border-box", display: "flex", alignItems: "center", flexWrap: "nowrap", gap: 6, overflow: fixed ? "hidden" : "visible", transition: `height 0.3s ${easing}` }}>
                {tags.length === 0 ? (
                    <span style={{ fontSize: 12, lineHeight: 1, color: "#99A1AF", fontFamily: "'Schibsted Grotesk', sans-serif", paddingLeft: 4 }}>Add filters…</span>
                ) : (
                    tags.map((tag) => (
                        <TagPill key={tag} label={tag} onRemove={() => onRemoveTag(tag)} />
                    ))
                )}
            </div>
            <span style={{ fontSize: 11, color: "#B0B0B0", fontFamily: "'Schibsted Grotesk', sans-serif", fontVariantNumeric: "tabular-nums", textAlign: "center", marginTop: 2 }}>
                h: {currentHeight}px
            </span>
        </div>
    )
}

export default function InputTagsDemo() {
    const [tags, setTags] = useState([])
    const fieldWidth = 300

    const addTag = (tag) => {
        if (!tags.includes(tag) && tags.length < MAX_TAGS) setTags([...tags, tag])
    }
    const removeTag = (tag) => setTags(tags.filter((t) => t !== tag))

    const availableToAdd = AVAILABLE_TAGS.filter((t) => !tags.includes(t))

    return (
        <div style={{ width: "100%", minHeight: "100vh", backgroundColor: "#F5F5F5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Schibsted Grotesk', sans-serif", gap: 24, padding: "24px 12px", boxSizing: "border-box" }}>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch", gap: 16, width: "100%", maxWidth: 310 }}>
                <InputField tags={tags} onRemoveTag={removeTag} fixed={false} label="Not fixed" fieldWidth={fieldWidth} />
                <InputField tags={tags} onRemoveTag={removeTag} fixed={true} label="Fixed height" fieldWidth={fieldWidth} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, maxWidth: 310 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center", maxWidth: 310, minHeight: 24 }}>
                    {availableToAdd.length === 0 ? (
                        <span style={{ fontSize: 11, color: "#99A1AF", fontFamily: "'Schibsted Grotesk', sans-serif" }}>
                            Max tags added — remove one to add another.
                        </span>
                    ) : (
                        availableToAdd.map((tag) => (
                            <div key={tag} onClick={() => addTag(tag)} style={{ display: "inline-flex", alignItems: "center", gap: 4, height: 24, padding: "0 9px", borderRadius: 4, backgroundColor: "rgba(118,118,128,0.08)", border: "1px dashed #D1D5DB", fontSize: 11, fontWeight: 500, color: "#364153", fontFamily: "'Schibsted Grotesk', sans-serif", cursor: "pointer", userSelect: "none", whiteSpace: "nowrap" }}>
                                <PlusIcon size={9} color="#ADADAD" />
                                <span style={{ lineHeight: 1 }}>{tag}</span>
                            </div>
                        ))
                    )}
                </div>
                <p style={{ fontSize: 12, color: "#999", margin: 0, textAlign: "center", fontFamily: "'Schibsted Grotesk', sans-serif" }}>
                    Add or remove tags to compare.
                </p>
            </div>
        </div>
    )
}

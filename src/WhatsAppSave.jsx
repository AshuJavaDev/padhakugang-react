import React from "react";

// Keeps a code safe without us collecting any phone number: WhatsApp opens with the text typed in,
// the student picks their own chat and presses Send. Nothing is sent by PadhakuGang.
export default function WhatsAppSave({ code, path, what, className }) {
  const text = `My PadhakuGang ${what} code: ${code}\nOpen: ${window.location.origin}${path}\nKeep this private.`;
  return (
    <>
      {React.createElement(
        "a",
        { href: `https://wa.me/?text=${encodeURIComponent(text)}`, target: "_blank", rel: "noopener noreferrer", className },
        "💬 Save to my WhatsApp"
      )}
      <small style={{ display: "block", width: "100%", color: "#5a657c" }}>
        Choose your own chat (“Message yourself”), not a group.
      </small>
    </>
  );
}

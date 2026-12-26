import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// each page gets its own browser-tab title (also what appears in history and bookmarks)
const TITLES = {
  "/notes": "Notes",
  "/studyroom": "Study Room",
  "/study-partner": "Study Partner",
  "/tribute": "Tribute",
  "/check": "Check your code",
  "/parents": "For parents",
  "/board": "Room board",
  "/terms": "Terms & Conditions",
  "/privacy": "Privacy Policy",
  "/grievance": "Grievance",
  "/faq": "FAQ",
  "/about": "About",
  "/admin": "Mentor Dashboard",
  "/admin/login": "Mentor Login",
};

export default function usePageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const name = TITLES[pathname.replace(/\/+$/, "")];
    document.title = name ? `${name} · PadhakuGang` : "PadhakuGang · Study together, free";
    window.scrollTo(0, 0);
  }, [pathname]);
}

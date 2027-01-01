// Text is transcribed from supplied legal-pages.md and faq-about.md drafts.
// [REVIEW] markers and unresolved placeholders are intentionally retained.
export const CONTACT = {
  "supportEmail": "padhakuganghq@gmail.com",
  "grievanceOfficer": "[GRIEVANCE OFFICER NAME]",
  "grievanceEmail": "padhakuganghq@gmail.com",
  "takedownEmail": "padhakuganghq@gmail.com"
};

import { MENTOR_FORM_URL, FEEDBACK_FORM_URL } from "../config.js";

export const PAGES = {
  terms: {
    title: "Terms & Conditions",
    updated: "29 November 2026",
    intro: [
      "Welcome to PadhakuGang!",
      "PadhakuGang is a free online study-room platform where students can study together, join exam-based rooms, chat, share study materials, send direct messages (DMs), and ask mentors questions.",
      "By using PadhakuGang, you agree to these Terms & Conditions."
    ],
    sections: [
      {
        "id": "1-who-can-use-padhakugang",
        "heading": "1. Who Can Use PadhakuGang?",
        blocks: [
          {
            type: "list",
            items: [
              "You must be at least 13 years old.",
              "Users under 18 are placed in separate, age-based study-room worlds.",
              "School students may join only designated school rooms.",
              "Users must provide correct information about their age, class, or study stage.",
              "You must not enter rooms that are not meant for your age group."
            ]
          },
          { type: "paragraph", text: "[REVIEW] Users under 18 may require verifiable parental consent under applicable Indian data protection law. Separate rooms do not replace any required consent." }
        ]
      },
      {
        "id": "2-study-room-rules",
        "heading": "2. Study-Room Rules",
        blocks: [
          { type: "paragraph", text: "PadhakuGang is a place for learning. Please:" },
          {
            type: "list",
            items: [
              "Treat students, mentors, and administrators respectfully.",
              "Keep discussions related to studying and exams.",
              "Respect other people's privacy and personal boundaries.",
              "Follow instructions given by room mentors and administrators.",
              "Report harmful content instead of spreading it."
            ]
          }
        ]
      },
      {
        "id": "3-prohibited-content-and-behaviour",
        "heading": "3. Prohibited Content and Behaviour",
        blocks: [
          { type: "paragraph", text: "The following are not allowed in rooms, chats, DMs, or uploaded files:" },
          {
            type: "list",
            items: [
              "Abuse, bullying, harassment, or repeated unwanted messages.",
              "Hate speech or discrimination based on religion, caste, gender, or identity.",
              "Pornography, sexual content, sexual harassment, or exploitation of minors.",
              "Threats, intimidation, or encouragement of violence.",
              "Encouraging suicide, self-harm, or other dangerous acts.",
              "Impersonation, fake identities, scams, or deliberate deception.",
              "Spam, promotional advertisements, and unwanted commercial messages.",
              "Exam cheating, leaked examination papers, or stolen confidential materials.",
              "Publishing another person's phone number, address, photographs, or other private information without permission.",
              "Copyright infringement, malicious files, or any other illegal content."
            ]
          },
          { type: "paragraph", text: "These rules apply to public rooms, private messages, and shared materials." }
        ]
      },
      {
        "id": "4-file-sharing-rules",
        "heading": "4. File-Sharing Rules",
        blocks: [
          { type: "paragraph", text: "Share materials that you own or have permission to distribute." },
          { type: "subheading", text: "Allowed materials:" },
          {
            type: "list",
            items: [
              "Your own handwritten or typed study notes.",
              "Photographs of your own handwritten notes.",
              "Previous-year questions (PYQs) and official exam papers that may lawfully be shared.",
              "Free government study materials that are permitted to be redistributed.",
              "Charts, diagrams, summaries, and revision notes created by you."
            ]
          },
          { type: "subheading", text: "Not allowed:" },
          {
            type: "list",
            items: [
              "Full copyrighted textbooks or scanned books without permission.",
              "Paid coaching notes, test series, or course materials without redistribution rights.",
              "Copyrighted monthly current-affairs magazines or other paid publications without permission.",
              "Pirated PDFs or materials obtained illegally.",
              "Files that violate another person's privacy or intellectual property rights."
            ]
          },
          { type: "paragraph", text: "If a book, coaching material, or magazine is available on an official website, share its official link instead of uploading an unauthorised copy." },
          { type: "subheading", text: "File Size Limits:" },
          {
            type: "list",
            items: [
              "PDF files: maximum 20 MB.",
              "Images: maximum 5 MB."
            ]
          },
          { type: "subheading", text: "Uploader Responsibility:" },
          { type: "paragraph", text: "By uploading a file, you confirm:" },
          { type: "paragraph", text: "\"This material is my own or I have permission to share it.\"" },
          { type: "paragraph", text: "You are responsible for the materials you upload." },
          { type: "paragraph", text: "PadhakuGang may remove, block, or restrict access to any file that breaks these rules or applicable law." },
          { type: "paragraph", text: "[REVIEW] Confirm that upload permissions, file-size limits, and copyright restrictions match the actual website." }
        ]
      },
      {
        "id": "5-copyright-complaints-and-takedown",
        "heading": "5. Copyright Complaints and Takedown",
        blocks: [
          { type: "paragraph", text: "If you believe a file violates your copyright, email:" },
          { type: "paragraph", text: `${CONTACT.takedownEmail}` },
          { type: "subheading", text: "Please include:" },
          {
            type: "list",
            items: [
              "The file name.",
              "The study room where it was shared.",
              "A link to the file, if available.",
              "Proof that you own the material or are authorised to complain.",
              "A short explanation of the issue."
            ]
          },
          { type: "paragraph", text: "PadhakuGang will review the complaint and remove or disable access to material where required, within the applicable legal deadline." },
          { type: "paragraph", text: "[REVIEW] A lawyer should confirm the copyright complaint process, applicable takedown deadlines, and evidence-preservation requirements." }
        ]
      },
      {
        "id": "6-moderation-and-removal",
        "heading": "6. Moderation and Removal",
        blocks: [
          { type: "paragraph", text: "Mentors and administrators may take action when users break the rules." },
          { type: "subheading", text: "Actions may include:" },
          {
            type: "list",
            items: [
              "Muting a user for 20 minutes.",
              "Removing a user from a study room.",
              "Deleting or restricting shared files.",
              "Permanently removing users who repeatedly or seriously violate the rules."
            ]
          },
          { type: "paragraph", text: "Serious violations may lead to immediate removal." }
        ]
      },
      {
        "id": "7-protect-your-personal-information",
        "heading": "7. Protect Your Personal Information",
        blocks: [
          { type: "paragraph", text: "For your safety:" },
          {
            type: "list",
            items: [
              "Do not share your mobile number publicly.",
              "Avoid sharing your home address, school address, passwords, or private documents.",
              "If you choose to contact another student outside PadhakuGang, consider using a separate Gmail address or a Telegram username.",
              "On Telegram, set phone-number visibility to \"Nobody\" and check who can find you using your number."
            ]
          },
                { type: "paragraph", text: "Be careful when communicating with people you do not personally know." },
      { type: "paragraph", text: "Use your own judgment. If you choose to share personal information with other users, or to contact or meet someone you met on PadhakuGang, you do so at your own risk. Please make a conscious decision. PadhakuGang cannot verify who users are and is not responsible for what happens when you deal with strangers or share your details outside the platform. If anyone makes you uncomfortable, report them to a mentor or at padhakuganghq@gmail.com." },
        ]
      },
      {
        "id": "8-mentors-and-study-advice",
        "heading": "8. Mentors and Study Advice",
        blocks: [
          { type: "paragraph", text: "Mentors may answer academic questions and offer study guidance." },
          { type: "paragraph", text: "However, PadhakuGang does not guarantee that every answer will be correct, complete, or suitable for every examination." },
          { type: "paragraph", text: "Always check important facts against official examination notices and reliable sources." }
        ]
      },
      {
        "id": "9-no-guarantee-of-results",
        "heading": "9. No Guarantee of Results",
        blocks: [
          { type: "paragraph", text: "PadhakuGang is a free educational support platform." },
          { type: "paragraph", text: "We do not guarantee examination success, selection, marks, rankings, admission, or employment." },
          { type: "paragraph", text: "Your preparation and results remain your responsibility." }
        ]
      },
      {
        "id": "10-service-availability",
        "heading": "10. Service Availability",
        blocks: [
          { type: "paragraph", text: "PadhakuGang is currently offered free of charge." },
          { type: "paragraph", text: "We may update features, change rules, restrict access, suspend services, or discontinue parts of the platform when necessary." },
          { type: "paragraph", text: "We aim to provide a useful and safe service, but cannot guarantee uninterrupted availability." },
          { type: "paragraph", text: "[REVIEW] A lawyer should review service disclaimers and limitations of liability under applicable Indian law." }
        ]
      },
      {
        "id": "11-complaints-and-grievances",
        "heading": "11. Complaints and Grievances",
        blocks: [
          { type: "paragraph", text: "If you experience harassment, copyright infringement, privacy problems, or other rule violations, please visit our Grievance Officer page." },
          { type: "paragraph", text: "You may also contact:" },
          { type: "paragraph", text: `${CONTACT.grievanceEmail}` },
          { type: "paragraph", text: "We will handle complaints under applicable Indian law." }
        ]
      },
      {
        "id": "12-updates-to-these-terms",
        "heading": "12. Updates to These Terms",
        blocks: [
          { type: "paragraph", text: "We may update these Terms & Conditions when necessary." },
          { type: "paragraph", text: "Changes will be published on the website. Continued use after the updated terms take effect will be subject to applicable law." },
          { type: "paragraph", text: "[REVIEW] Confirm the notice and consent process required for material changes, including changes affecting children." },
          { type: "paragraph", text: "---" }
        ]
      },
      {
        "id": "independent-community-disclaimer",
        "heading": "Independent Community Disclaimer",
        blocks: [
          { type: "paragraph", text: "PadhakuGang is a free, independent student community for studying together and sharing permitted learning materials. It is not connected with, affiliated with, endorsed by, or officially recognised by UPSC, BPSC, SSC, NTA, any other exam body, or any government department. Exam names are used only to help students find relevant study rooms. Room chats, shared materials and volunteer mentor replies are community contributions, not official exam notices or advice. For exam dates, eligibility, syllabuses, rules and results, always check the relevant body's official website." }
        ]
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updated: "30 December 2026",
    intro: [
      "Your privacy matters to us.",
      "This Privacy Policy explains what information PadhakuGang collects, why we use it, and how you can request correction or deletion."
    ],
    sections: [
      {
        "id": "1-information-we-collect",
        "heading": "1. Information We Collect",
        blocks: [
          { type: "paragraph", text: "When you use PadhakuGang, we may collect:" },
          { type: "subheading", text: "Your profile information:" },
          {
            type: "list",
            items: [
              "Name.",
              "Exam you are preparing for.",
              "Class or study stage.",
              "College name.",
              "City and state.",
              "Gender, used privately for study-partner matching.",
              "Optional \"About You\" information.",
              "Optional WhatsApp number, only from students who say they are 18 or older and tick the consent box."
            ]
          },
          { type: "paragraph", text: "About the WhatsApp number: we keep it with your name, room, class or stage and city to know our students. We will ask you before sending any message to it. It is not shown to other students or mentors, not used for outside advertising, and not sold or shared. You can ask us to delete it by writing to the Grievance Officer. It is deleted if you have not visited for two years." },
          { type: "paragraph", text: "A parent or guardian can also leave their own WhatsApp number on the Parents page. It is kept and deleted the same way." },
          { type: "paragraph", text: "We also count visits by class, exam room, city, exam and school or college name. These counts carry no name, number or device code." },
          { type: "paragraph", text: "If you forget your Study Partner code and ask for it, we email it to the Gmail address you gave with your request." },
          { type: "paragraph", text: "Notes: a note you share, with its title and your room name, is shown to people in that room until a mentor removes it. Ask us to remove yours at any time. Likes are counted once per device." },
          { type: "paragraph", text: "Room board: what you write in a post or reply, with the name you give, can be read by everyone. Posts are removed after 60 days, or earlier with your post code." },
          { type: "paragraph", text: "Polls: your vote is counted once per device, without your name. Polls and votes are deleted after 30 days." },
          { type: "paragraph", text: "Study Partner: we keep the answers in your request, the contact you chose to share, and the IP address it was sent from, to match students and look into reports." },
          { type: "paragraph", text: "Reports: when someone reports a private chat, the last messages of that chat are saved with the report so that a mentor can judge it." },
          { type: "paragraph", text: "Voice answers on the Practice Hub: the recording is sent through our server to an outside speech-to-text service (Google Gemini, or Deepgram if Gemini is not available) to turn it into text." },
          { type: "paragraph", text: "[REVIEW] Lawyer: confirm the consent wording for the WhatsApp number, the two-year retention and the way to withdraw." },
          { type: "subheading", text: "Your activity:" },
          {
            type: "list",
            items: [
              "Messages sent in study rooms.",
              "Direct messages (DMs).",
              "Files you upload or share.",
              "Questions submitted to mentors."
            ]
          },
          { type: "subheading", text: "Technical information:" },
          {
            type: "list",
            items: [
              "A device code stored in your browser.",
              "IP address and upload details recorded when files are uploaded.",
              "IP address recorded when a Study Partner request is made."
            ]
          },
          { type: "paragraph", text: "[REVIEW] Confirm exactly which profile details are visible to other students, who can access DMs, and whether any other technical information is collected." }
        ]
      },
      {
        "id": "2-why-we-collect-information",
        "heading": "2. Why We Collect Information",
        blocks: [
          { type: "paragraph", text: "We use this information to:" },
          {
            type: "list",
            items: [
              "Run study rooms and related features.",
              "Help students communicate and find study partners.",
              "Support mentor questions and answers.",
              "Prevent harassment, spam, and misuse.",
              "Moderate content and investigate complaints.",
              "Respond to valid legal requests.",
              "Maintain platform safety."
            ]
          },
          { type: "paragraph", text: "We do not sell users' personal data." },
          { type: "paragraph", text: "We do not use personal data for advertising profiles or targeted advertising." },
          { type: "paragraph", text: "We do not track or profile children for behavioural advertising." }
        ]
      },
      {
        "id": "3-children-and-student-privacy",
        "heading": "3. Children and Student Privacy",
        blocks: [
          { type: "paragraph", text: "PadhakuGang allows students aged 13 and above." },
          { type: "paragraph", text: "Users under 18 are placed in separate age-based room worlds. School students may participate only in designated school rooms." },
          { type: "paragraph", text: "We do not use children's personal information for behavioural tracking or profiling." },
          { type: "paragraph", text: "[REVIEW] Age-based separation alone is not sufficient for data protection compliance. A lawyer must review verifiable parental consent, age assurance, and protections for users under 18 before the platform processes children's personal data." }
        ]
      },
      {
        "id": "4-file-upload-records",
        "heading": "4. File Upload Records",
        blocks: [
          { type: "paragraph", text: "For every uploaded file, PadhakuGang stores an upload log containing:" },
          {
            type: "list",
            items: [
              "File name.",
              "File size.",
              "Study room.",
              "Uploader's name.",
              "Device code.",
              "IP address.",
              "Date and time of upload."
            ]
          },
          { type: "subheading", text: "How Long Are Upload Logs Kept?:" },
          { type: "paragraph", text: "Upload logs are kept:" },
          {
            type: "list",
            items: [
              "While the uploaded file exists.",
              "For 180 days after the file is deleted.",
              "For longer if required by a valid court order, legally authorised government direction, or applicable law."
            ]
          },
          { type: "paragraph", text: "After the required retention period ends, the logs are automatically deleted, unless further retention is legally required." },
          { type: "subheading", text: "Why Are Upload Logs Stored?:" },
          { type: "paragraph", text: "These records are used only for platform safety, investigating misuse, handling legal complaints, and responding to valid legal requests." },
          { type: "paragraph", text: "They are not used for advertising or commercial profiling." },
          { type: "paragraph", text: "[REVIEW] Check the applicable statutory retention periods, including the IT Rules and DPDP Rules. Confirm that automatic deletion after the applicable period is technically implemented." }
        ]
      },
      {
        "id": "5-chats-dms-and-shared-files",
        "heading": "5. Chats, DMs, and Shared Files",
        blocks: [
          { type: "paragraph", text: "Messages and shared files may contain personal information." },
          { type: "paragraph", text: "Please do not share sensitive information about yourself or others." },
          { type: "paragraph", text: "Information posted in a study room may be visible to other users who have access to that room." },
          { type: "paragraph", text: "Private messages are intended for their participants. However, authorised access or disclosure may be necessary for safety, moderation, or valid legal requirements." },
          { type: "paragraph", text: "[REVIEW] Confirm actual message visibility, administrator access, message retention, and deletion behaviour before publishing this section." }
        ]
      },
      {
        "id": "6-data-storage-and-security",
        "heading": "6. Data Storage and Security",
        blocks: [
          { type: "paragraph", text: "PadhakuGang stores platform data on a server located in India." },
          { type: "paragraph", text: "We use reasonable technical and organisational measures to protect personal information against unauthorised access, misuse, and loss." },
          { type: "paragraph", text: "However, no internet service can guarantee complete security." },
          { type: "paragraph", text: "[REVIEW] Verify that the server, database, stored files, backups, and any third-party services follow the stated storage and security practices." }
        ]
      },
      {
        "id": "7-sharing-information",
        "heading": "7. Sharing Information",
        blocks: [
          { type: "paragraph", text: "We do not sell personal information." },
          { type: "paragraph", text: "Information may be accessed by authorised persons when necessary to operate, secure, or moderate the platform." },
          { type: "paragraph", text: "We may disclose information when required by valid legal requests or applicable Indian law." },
          { type: "paragraph", text: "[REVIEW] Identify any hosting providers or other service providers that process personal data and confirm whether further disclosures are necessary." }
        ]
      },
      {
        "id": "8-your-privacy-rights",
        "heading": "8. Your Privacy Rights",
        blocks: [
          { type: "paragraph", text: "You may request:" },
          {
            type: "list",
            items: [
              "Correction of incorrect personal information.",
              "Deletion of personal information, where permitted by law.",
              "Information about how your personal data is used.",
              "Help with a privacy complaint."
            ]
          },
          { type: "paragraph", text: "To submit a request, contact:" },
          { type: "paragraph", text: `${CONTACT.grievanceEmail}` },
          { type: "paragraph", text: "We may need to verify that the request relates to your information before acting." },
          { type: "paragraph", text: "Some records may need to be retained to meet legal obligations." },
          { type: "paragraph", text: "[REVIEW] Confirm the applicable rights, request procedures, and response requirements under the DPDP Act, 2023 and its commencement schedule." }
        ]
      },
      {
        "id": "9-changes-to-this-policy",
        "heading": "9. Changes to This Policy",
        blocks: [
          { type: "paragraph", text: "We may update this Privacy Policy when our services, data practices, or legal requirements change." },
          { type: "paragraph", text: "Changes will be shown on padhakugang.com." },
          { type: "paragraph", text: "[REVIEW] Confirm when separate notice or fresh consent is required." }
        ]
      },
      {
        "id": "10-contact-us",
        "heading": "10. Contact Us",
        blocks: [
          { type: "paragraph", text: "For privacy concerns, correction requests, or deletion requests, please visit the Grievance Officer page." },
          { type: "paragraph", text: "Grievance Officer: Ashutosh Narayan" },
          { type: "paragraph", text: `Email: ${CONTACT.grievanceEmail}` },
          { type: "paragraph", text: "---" }
        ]
      },
    ],
  },
  grievance: {
    title: "Grievance Officer",
    intro: [
      "We want PadhakuGang to remain a safe, respectful, and helpful place for students.",
      "If you face harassment, harmful content, privacy issues, copyright problems, or misuse of the platform, you can submit a complaint."
    ],
    sections: [
      {
        "id": "contact-details",
        "heading": "Contact Details",
        blocks: [
          { type: "paragraph", text: "Grievance Officer: Ashutosh Narayan" },
          { type: "paragraph", text: "Platform: PadhakuGang" },
          { type: "paragraph", text: "Website: padhakugang.com" },
          { type: "paragraph", text: `Email: ${CONTACT.grievanceEmail}` },
          { type: "paragraph", text: "Country: India" },
          { type: "paragraph", text: "[REVIEW] Confirm the required public contact details and Grievance Officer appointment under applicable Indian law." }
        ]
      },
      {
        "id": "how-to-submit-a-complaint",
        "heading": "How to Submit a Complaint",
        blocks: [
          { type: "paragraph", text: `Send an email to ${CONTACT.grievanceEmail}.` },
          { type: "subheading", text: "Please include:" },
          {
            type: "list",
            items: [
              "Your name and a way to contact you.",
              "The study room or area where the incident happened.",
              "The username involved, if known.",
              "A short description of the problem.",
              "The date and approximate time of the incident.",
              "Relevant screenshots, file names, or links, if available."
            ]
          },
          { type: "paragraph", text: "Please do not send unnecessary personal information or forward harmful intimate images." },
          { type: "paragraph", text: "For copyright complaints, please also provide proof of ownership or authorisation." }
        ]
      },
      // CHECK: Draft says resolve general complaints within 7 days, while card requires complaints decided within 7 days; confirm operational/legal distinction.
      {
        "id": "complaint-response-time",
        "heading": "Complaint Response Time",
        blocks: [
          { type: "paragraph", text: "We aim to:" },
          {
            type: "list",
            items: [
              "Acknowledge complaints within 24 hours.",
              "Resolve general complaints within 7 days.",
              "Handle certain harmful-content complaints within shorter legal deadlines."
            ]
          },
          { type: "paragraph", text: "Urgent complaints involving intimate images, impersonation, exploitation, or serious safety threats will receive priority." },
          { type: "paragraph", text: "Where applicable, removal or restriction of certain intimate images or impersonation content must be handled within 2 hours of receiving a qualifying complaint." },
          { type: "paragraph", text: "Other applicable legal deadlines will also be followed." },
          { type: "paragraph", text: "[REVIEW] Confirm current grievance and takedown deadlines, escalation procedures, and the ability to meet urgent deadlines." }
        ]
      },
      {
        "id": "what-happens-after-you-complain",
        "heading": "What Happens After You Complain?",
        blocks: [
          { type: "paragraph", text: "We will review the information provided and take appropriate action where needed." },
          { type: "paragraph", text: "Depending on the issue, we may remove content, delete files, restrict access, mute users, or remove users from the platform." },
          { type: "paragraph", text: "We may request more information if necessary." }
        ]
      },
      {
        "id": "if-you-are-not-satisfied",
        "heading": "If You Are Not Satisfied",
        blocks: [
          { type: "paragraph", text: "If your complaint is not resolved or you disagree with the decision, you may have the right to appeal through India's Grievance Appellate Committee, where applicable." },
          { type: "paragraph", text: "Official website: https://gac.gov.in" },
          { type: "paragraph", text: "[REVIEW] Confirm appeal eligibility and the current appeal procedure." }
        ]
      },
      {
        "id": "important-safety-note",
        "heading": "Important Safety Note",
        blocks: [
          { type: "paragraph", text: "If someone is in immediate danger, contact local emergency services or the appropriate authorities." },
          { type: "paragraph", text: `For a complaint about PadhakuGang, contact ${CONTACT.grievanceEmail}.` },
          { type: "paragraph", text: "We take complaints seriously and aim to handle them fairly and respectfully." },
          { type: "paragraph", text: "---" }
        ]
      },
    ],
  },
  faq: {
    title: "FAQ",
    items: [
      {
        "q": "Is PadhakuGang free?",
        "a": "Yes! PadhakuGang is 100% free. Come study and help each other."
      },
      {
        "q": "क्या PadhakuGang फ्री है?",
        "a": "हाँ! PadhakuGang 100% फ्री है। यहाँ साथ पढ़िए और एक-दूसरे की मदद कीजिए।"
      },
      {
        "q": "Do I need to create an account?",
        "a": "No sign-up or password needed. Just fill in a short join form with your nickname, exam and class/stage."
      },
      {
        "q": "क्या मुझे account बनाना होगा?",
        "a": "नहीं, sign-up या password की ज़रूरत नहीं। बस छोटा-सा join form भरें: nickname, exam और class/stage।"
      },
      {
        "q": "Which study rooms are available?",
        "a": "There are 13 rooms: Chhote Toppers, Board Ke Baadshah, Doctor Sahab, Next Rancho, Final Boss 12th, Hisaab Kitaab Gang, Bada Doctor Sahab, Future DM Sahab, SSC Warriors, Bank Wale Babu, Railway Express, Sarkari Naukri Adda and Debit Credit Dosti."
      },
      {
        "q": "कौन-कौन से study rooms हैं?",
        "a": "कुल 13 rooms हैं: Chhote Toppers, Board Ke Baadshah, Doctor Sahab, Next Rancho, Final Boss 12th, Hisaab Kitaab Gang, Bada Doctor Sahab, Future DM Sahab, SSC Warriors, Bank Wale Babu, Railway Express, Sarkari Naukri Adda और Debit Credit Dosti।"
      },
      {
        "q": "How do I join a room?",
        "a": "Choose your exam or class, enter a nickname and join the matching room."
      },
      {
        "q": "Room में कैसे जुड़ें?",
        "a": "अपना exam या class चुनें, nickname डालें और उससे जुड़ा room join करें।"
      },
      {
        "q": "Who are the mentors?",
        "a": "Mentors are unpaid volunteers assigned to rooms. They help with questions and keep chats friendly; they are not official exam-body representatives."
      },
      {
        "q": "Mentors कौन हैं?",
        "a": "Mentors बिना पैसे के मदद करने वाले volunteers हैं, जिन्हें rooms की ज़िम्मेदारी दी जाती है। वे सवालों में मदद करते हैं और chat को अच्छा बनाए रखते हैं। वे किसी exam body के आधिकारिक प्रतिनिधि नहीं हैं।"
      },
      {
        "q": "How do I ask a mentor a question?",
        "a": "Post your question in the room chat so the room's mentor can see it. Other students may help too."
      },
      {
        "q": "Mentor से सवाल कैसे पूछूँ?",
        "a": "Room chat में अपना सवाल लिखें, ताकि उस room के mentor उसे देख सकें। दूसरे छात्र भी मदद कर सकते हैं।"
      },
      {
        "q": "Can I share notes and PDFs?",
        "a": "Yes, share useful notes and PDFs you own or have permission to share. Do not upload pirated paid books, paid test-series, or coaching material shared without permission."
      },
      {
        "q": "क्या मैं notes और PDFs शेयर कर सकता/सकती हूँ?",
        "a": "हाँ, अपने notes और वे PDFs शेयर करें जिनकी अनुमति आपके पास है। Pirated paid books, paid test-series या बिना अनुमति वाला coaching material शेयर न करें।"
      },
      {
        "q": "How long will my shared file stay visible?",
        "a": "Files may stay visible for 60 days. Please keep your own copy of anything important."
      },
      {
        "q": "शेयर की गई file कितने दिन दिखेगी?",
        "a": "File 60 दिन तक दिखाई दे सकती है। ज़रूरी चीज़ की अपनी copy भी रखें।"
      },
      {
        "q": "What if I see bullying or an unsafe message?",
        "a": "Tap the 🚩 report button on the message. That room's mentors will receive the report."
      },
      {
        "q": "Bullying या गलत message दिखे तो क्या करूँ?",
        "a": "उस message पर 🚩 report button दबाएँ। Report उस room के mentors तक जाएगी।"
      },
      {
        "q": "What happens when someone breaks room rules?",
        "a": "The usual steps are a warning, then a 20-minute mute, then removal from the room. Serious cases may lead to further action."
      },
      {
        "q": "Room rules तोड़ने पर क्या होगा?",
        "a": "आम तौर पर पहले warning, फिर 20 मिनट का mute और फिर room से removal हो सकता है। गंभीर मामलों में आगे की कार्रवाई भी हो सकती है।"
      },
      {
        "q": "Can I use PadhakuGang on my phone?",
        "a": "Yes. You can open padhakugang.com in your phone's browser."
      },
      {
        "q": "क्या फोन पर PadhakuGang चला सकता/सकती हूँ?",
        "a": "हाँ। अपने फोन के browser में padhakugang.com खोलें।"
      },
      {
        "q": "What is Privacy Mode? Do I have to reply to DMs?",
        "a": "Privacy Mode gives you a way to manage direct messages. You never have to reply to a DM, even if someone keeps asking."
      },
      {
        "q": "Privacy Mode क्या है? क्या DM का जवाब देना ज़रूरी है?",
        "a": "Privacy Mode से आप direct messages को मैनेज कर सकते हैं। किसी भी DM का जवाब देना आपकी मजबूरी नहीं है।"
      },
      {
        "q": "Is there a separate space for school students?",
        "a": "Yes. Class 9–10 students have separate school-only rooms, away from exam/adult rooms. Never share your phone number, home address or other personal details."
      },
      {
        "q": "क्या school students के लिए अलग rooms हैं?",
        "a": "हाँ। Class 9–10 के लिए अलग school-only rooms हैं, जो exam/adult rooms से अलग हैं। अपना phone number, घर का पता या दूसरी निजी जानकारी कभी शेयर न करें।"
      },
      {
        "q": "I feel very stressed or low. Who can I talk to?",
        "a": "You can call Tele-MANAS at 14416 (free, 24×7). If someone is in immediate danger, call 112. Mentors are not counsellors."
      },
      {
        "q": "मैं बहुत stress या उदासी महसूस कर रहा/रही हूँ। किससे बात करूँ?",
        "a": "Tele-MANAS को 14416 पर कॉल करें (फ्री, 24×7)। तुरंत खतरा हो तो 112 पर कॉल करें। Mentors counsellors नहीं हैं।"
      },
      {
        "q": "Where do I send feedback or a complaint?",
        "a": `See the Talk to us page or write to ${CONTACT.supportEmail}. You can also report a specific room message with 🚩.`
      },
      {
        "q": "Feedback या complaint कहाँ भेजूँ?",
        "a": `Talk to us page देखें या ${CONTACT.supportEmail} पर लिखें। Room के किसी message को 🚩 से report भी कर सकते हैं।`
      },
      {
        "q": "Who runs PadhakuGang?",
        "a": "PadhakuGang is a free student community. We are Padhakus too. PadhakuGang is built in Dhanbad, Jharkhand, by Padhakus who spent years preparing for competitive exams, and we built the study room we wished we had."
      },
      {
        "q": "PadhakuGang कौन चलाता है?",
        "a": "PadhakuGang छात्रों की एक फ्री community है। हम भी पढ़ाकू हैं। PadhakuGang को झारखंड के धनबाद में उन पढ़ाकुओं ने बनाया है जिन्होंने कई साल competitive exams की तैयारी की, और हमने वही study room बनाया जो हमें खुद चाहिए था।"
      }
    ],
  },
  about: {
    title: "About PadhakuGang",
    intro: [

    ],
    sections: [
      {
        "id": "about-english",
        "heading": "About — English",
        blocks: [
          { type: "paragraph", text: "Studying for an exam can feel lonely. You may spend hours with your books and still wish you had someone to ask a quick question, share a useful note with, or simply say, “Let's study together.” That's why PadhakuGang exists." },
          { type: "paragraph", text: "PadhakuGang is a friendly online study-room community for students across India. Choose a room for your exam or class, enter a nickname and start chatting—no account or password needed. Meet students preparing for similar goals, discuss GK, Maths, NCERT and other subjects, and share notes or PDFs that you have permission to share. You can also ask questions in room chat, where volunteer mentors and fellow students may help." },
          { type: "paragraph", text: "School students in Class 9–10 have separate rooms. We want every student to feel welcome, respected and comfortable saying no to unwanted messages." },
          { type: "paragraph", text: "Our promise is simple: 100% free, no ads in your way, study together." },
          { type: "paragraph", text: "We are Padhakus too. PadhakuGang is built in Dhanbad, Jharkhand, by Padhakus who spent years preparing for competitive exams, and we built the study room we wished we had." }
        ]
      },
      {
        "id": "about-hindi",
        "heading": "About — हिन्दी",
        blocks: [
          { type: "paragraph", text: "अकेले exam की तैयारी करना कभी-कभी मुश्किल लगता है। घंटों पढ़ने के बाद भी मन करता है कि कोई हो जिससे छोटा-सा सवाल पूछ सकें, अच्छे notes शेयर कर सकें या बस कह सकें, “चलो, साथ पढ़ते हैं।” इसी सोच से PadhakuGang बना है।" },
          { type: "paragraph", text: "PadhakuGang पूरे भारत के छात्रों के लिए एक दोस्ताना online study-room community है। अपना exam या class चुनें, nickname डालें और chat शुरू करें। Account या password की ज़रूरत नहीं। एक जैसी तैयारी कर रहे छात्रों से मिलें, GK, Maths, NCERT और दूसरे subjects पर चर्चा करें, और वे notes या PDFs शेयर करें जिनकी आपको अनुमति है। Room chat में सवाल भी पूछ सकते हैं; volunteer mentors और दूसरे छात्र मदद कर सकते हैं।" },
          { type: "paragraph", text: "Class 9–10 के बच्चों के लिए अलग school rooms हैं। हम चाहते हैं कि हर छात्र को यहाँ सम्मान मिले और वह किसी अनचाहे message को बिना झिझक मना कर सके।" },
          { type: "paragraph", text: "हमारा सीधा वादा है: 100% फ्री, पढ़ाई के बीच परेशान करने वाले ads नहीं, साथ मिलकर पढ़ाई।" },
          { type: "paragraph", text: "हम भी पढ़ाकू हैं। PadhakuGang को झारखंड के धनबाद में उन पढ़ाकुओं ने बनाया है जिन्होंने कई साल competitive exams की तैयारी की, और हमने वही study room बनाया जो हमें खुद चाहिए था।" },
          { type: "paragraph", text: "---" }
        ]
      },
      {
        "id": "talk to us-english",
        "heading": "Talk To Us — English",
        blocks: [
          { type: "paragraph", text: "Have a question, an idea or something you want us to know? We're listening." },
          {
            type: "list",
            items: [
              `Help with the website: Write to ${CONTACT.supportEmail} and briefly tell us what went wrong.`,
              `Feedback or suggestions: Share them through ${FEEDBACK_FORM_URL} or email ${CONTACT.supportEmail}.`,
              `Want to volunteer as a mentor (18+)? Apply here: ${MENTOR_FORM_URL}`,
              `Copyright or takedown complaint: Email ${CONTACT.supportEmail} with the material's description, where it appears and why you believe it should be removed.`,
              `Safety concern: Use the 🚩 button to report a message inside a room. For a serious concern, email ${CONTACT.supportEmail} with the details you can safely share. In immediate danger, call 112.`
            ]
          },
          { type: "paragraph", text: "Reports inside a room go to that room's mentors; for anything serious use the email above." },
          { type: "paragraph", text: "Please don't include passwords or sensitive personal information in your message." }
        ]
      },
      {
        "id": "talk to us-hindi",
        "heading": "Talk To Us — हिन्दी",
        blocks: [
          { type: "paragraph", text: "कोई सवाल, सुझाव या परेशानी है? हमें बताइए।" },
          {
            type: "list",
            items: [
              `Website में मदद चाहिए: ${CONTACT.supportEmail} पर लिखें और संक्षेप में बताएँ कि क्या दिक्कत हुई।`,
              `Feedback या सुझाव: ${FEEDBACK_FORM_URL} भरें या ${CONTACT.supportEmail} पर लिखें।`,
              `Volunteer mentor बनना चाहते हैं (18+)? यहाँ apply करें: ${MENTOR_FORM_URL}`,
              `Copyright या content हटाने की शिकायत: ${CONTACT.supportEmail} पर material की जानकारी, वह कहाँ दिख रहा है और उसे हटाने का कारण भेजें।`,
              `Safety की चिंता: Room में किसी message को 🚩 से report करें। गंभीर मामला हो तो ${CONTACT.supportEmail} पर उतनी जानकारी भेजें जितनी सुरक्षित तरीके से दे सकते हैं। तुरंत खतरा हो तो 112 पर कॉल करें।`
            ]
          },
          { type: "paragraph", text: "Room के अंदर की reports उसी room के mentors तक जाती हैं; गंभीर मामले के लिए ऊपर दिए email पर लिखें।" },
          { type: "paragraph", text: "अपने message में password या संवेदनशील निजी जानकारी न भेजें।" },
          { type: "paragraph", text: "---" }
        ]
      },
    ],
  },
};

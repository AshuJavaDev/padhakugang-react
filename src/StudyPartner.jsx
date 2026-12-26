import WhatsAppSave from "./WhatsAppSave.jsx";
import ForgotCode from "./ForgotCode.jsx";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ROOMS, STAGES } from "./rooms";
import { saveCode } from "./savedCodes";
import { SUBJECTS_BY_ROOM } from "./spSubjects";
import * as api from "./spApi";
import { useToast } from "./toast";
import "./StudyPartner.css";

const SLOTS = {
  EARLY: "5–8 am",
  MORNING: "8–11 am",
  MIDDAY: "11 am–2 pm",
  AFTERNOON: "2–5 pm",
  EVENING: "5–8 pm",
  NIGHT: "8–11 pm",
  LATE: "11 pm+",
};

const LABELS = {
  GREAT: "Great match",
  GOOD: "Good match",
  SOME: "Some things in common",
  CLOSEST: "Closest available",
};

const STYLE = {
  SILENT: "Alone first",
  DISCUSSION: "Discuss together",
  ACCOUNTABILITY: "Stay accountable",
  FLEXIBLE: "Mix of both",
};

const LEVEL = {
  BEGINNER: "Beginner",
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
};

const TEMPER = {
  CALM: "Mostly calm",
  STRESSED_SOMETIMES: "Get stressed sometimes",
  SHORT_TEMPERED: "Lose temper quickly at times",
  DEPENDS: "Depends on the day",
};

const ROUTINE = ["Morning", "Afternoon", "Evening", "Night", "Varies"];

const AGES = {
  UNDER_18: "Under 18",
  "18_19": "18 or 19",
  "20_PLUS": "20 or older",
};

const GENDERS = {
  FEMALE: "Woman",
  MALE: "Man",
  OTHER: "Another gender",
};

const PREFERENCES = {
  ANY: "No preference",
  SAME: "Same gender",
  OPPOSITE: "Different gender",
};

const REASONS = {
  SPAM: "Spam",
  ABUSE: "Abuse",
  FAKE: "Fake profile",
  UNSAFE: "Unsafe behaviour",
  OTHER: "Other",
};

const initial = {
  name: "",
  roomId: "",
  stage: "",
  ageGroup: "",
  gender: "",
  genderPref: "ANY",
  timeSlots: [],
  timeFlexible: false,
  level: "",
  subjectsNow: [],
  weakSubjects: [],
  strongSubjects: [],
  studyStyle: "",
  temper: "",
  routine: "",
  weakText: "",
  strongText: "",
  about: "",
  contactType: "GMAIL",
  contactValue: "",
  confirmAccurate: false,
};

const isMobile = (value) =>
  /^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ""));

const cleanCode = (value) => value.trim().toUpperCase();

function ErrorText({ message }) {
  return message ? (
    <p className="sp-error" role="alert">
      {message}
    </p>
  ) : null;
}

function SafetyBox({ school = false }) {
  return (
    <aside className="sp-safety">
      <strong>Keep contact safe</strong>
      <p>Use a Gmail address or Telegram username, not your mobile number.</p>
      <p>On Telegram, set phone-number visibility to “Nobody”.</p>
      {school && (
        <p>
          <strong>School students:</strong> share only a Gmail address or Telegram
          username. Do not share your phone number, home address or school details.
        </p>
      )}
    </aside>
  );
}

function Contact({ item, onReport }) {
  return (
    <div className="sp-contact">
      <strong>
        {item.mode === "MUTUAL" ? "You both said yes!" : "Contact shared"}
      </strong>
      <p>
        {item.mode === "MUTUAL"
          ? "You chose each other. You can now see each other's contact details."
          : "You can now see this partner's contact."}
      </p>
      <p className="sp-wrap">
        Contact: <strong>{item.contactValue}</strong>{" "}
        ({item.contactType === "GMAIL" ? "Gmail" : "Telegram"})
      </p>
      <button
        type="button"
        className="sp-secondary"
        onClick={() => navigator.clipboard?.writeText(item.contactValue || "")}
      >
        Copy contact
      </button>
      <SafetyBox />
      {onReport && (
        <button type="button" className="sp-link-button" onClick={onReport}>
          🚩 Report
        </button>
      )}
    </div>
  );
}

function ChipPicker({ items, selected, onToggle }) {
  return (
    <div className="sp-chips">
      {items.map(([id, label]) => (
        <button
          type="button"
          key={id}
          className={`sp-chip ${selected.includes(id) ? "sp-on" : ""}`}
          aria-pressed={selected.includes(id)}
          onClick={() => onToggle(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function makeSlip(code) {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 370;

  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f5f8ff";
  ctx.fillRect(0, 0, 600, 370);
  ctx.strokeStyle = "#1457e6";
  ctx.lineWidth = 7;
  ctx.strokeRect(12, 12, 576, 346);
  ctx.textAlign = "center";
  ctx.fillStyle = "#1457e6";
  ctx.font = "bold 37px Arial";
  ctx.fillText("PadhakuGang", 300, 80);
  ctx.fillStyle = "#242b3a";
  ctx.font = "26px Arial";
  ctx.fillText("Study Partner", 300, 132);
  ctx.font = "bold 52px monospace";
  ctx.fillText(code, 300, 210);
  ctx.fillStyle = "#5e6072";
  ctx.font = "18px Arial";
  ctx.fillText(new Date().toLocaleString("en-IN"), 300, 261);
  ctx.fillText("Check at padhakugang.com/check", 300, 315);

  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = `${code}-study-partner.png`;
  a.click();
}

function Field({ id, label, error, children, hint }) {
  return (
    <div className="sp-field">
      <label htmlFor={id}>{label}</label>
      {hint && <small>{hint}</small>}
      {children}
      <ErrorText message={error} />
    </div>
  );
}

function validate(data) {
  const err = {};
  const mandatory = [
    "name",
    "roomId",
    "stage",
    "ageGroup",
    "gender",
    "level",
    "studyStyle",
    "temper",
    "routine",
    "contactValue",
  ];

  mandatory.forEach((key) => {
    if (!String(data[key] || "").trim()) {
      err[key] = "Please complete this field.";
    }
  });

  if (data.name.trim().length > 60) {
    err.name = "Please use 60 characters or fewer.";
  }

  const room = ROOMS.find((r) => r.id === data.roomId);

  if (data.roomId && !room) {
    err.roomId = "Please choose a room.";
  }

  if (room && !room.allowedStages.includes(data.stage)) {
    err.stage = "Choose a stage for this room.";
  }

  if (!data.timeSlots.length && !data.timeFlexible) {
    err.timeSlots = "Choose at least one time, or tick that you are flexible.";
  }

  if (!data.subjectsNow.length) {
    err.subjectsNow = "Choose at least one subject.";
  }

  if (data.weakSubjects.some((x) => data.strongSubjects.includes(x))) {
    err.weakSubjects = "Weak and strong subjects cannot overlap.";
  }

  for (const key of ["weakText", "strongText"]) {
    if (data[key].length > 200) {
      err[key] = "Use 200 characters or fewer.";
    }
  }

  if (data.about.length > 160) {
    err.about = "Use 160 characters or fewer.";
  }

  if (!data.confirmAccurate) {
    err.confirmAccurate = "Please confirm your details are accurate.";
  }

  return err;
}

function Intro({ lookup, setLookup, message, openCode, onStart }) {
  return (
    <>
      <section className="sp-card">
        <h2>Need a study partner?</h2>
        <p>Tell us how you study. See a shortlist, then choose whom to request.</p>
        <p>Matches stay within your exam and your student group.</p>
        <ol className="sp-steps">
          <li>Share your study details.</li>
          <li>Review your partner shortlist.</li>
          <li>Choose whom to request and check your code later.</li>
        </ol>
        <p>
          Students under 18 are matched only with other under-18s and with 18–19
          year olds, and both people must say yes before contacts are shared.
        </p>
        <button type="button" onClick={onStart}>
          Start
        </button>
      </section>

      <section className="sp-card">
        <h2>Already have a code?</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            openCode(lookup);
          }}
        >
          <Field id="sp-lookup" label="Enter request code">
            <input
              id="sp-lookup"
              value={lookup}
              onChange={(e) => setLookup(e.target.value)}
              placeholder="SP-XXXXXX"
              autoCapitalize="characters"
            />
          </Field>
          <button type="submit">Check status</button>
        </form>
        <ForgotCode />
        <ErrorText message={message} />
      </section>
    </>
  );
}

function SubjectPicker({
  room,
  form,
  error,
  setFormField,
  setErrors,
  fieldKey,
  label,
  hint,
}) {
  return (
    <fieldset className="sp-field">
      <legend>{label}</legend>
      <small>{hint}</small>
      {room ? (
        <ChipPicker
          items={(SUBJECTS_BY_ROOM[room.id] || []).map((s) => [s, s])}
          selected={form[fieldKey]}
          onToggle={(id) => {
            if (
              fieldKey === "weakSubjects" &&
              form.strongSubjects.includes(id) &&
              !form.weakSubjects.includes(id)
            ) {
              setErrors((old) => ({
                ...old,
                weakSubjects: "Weak and strong subjects cannot overlap.",
              }));
              return;
            }

            if (
              fieldKey === "strongSubjects" &&
              form.weakSubjects.includes(id) &&
              !form.strongSubjects.includes(id)
            ) {
              setErrors((old) => ({
                ...old,
                strongSubjects: "Weak and strong subjects cannot overlap.",
              }));
              return;
            }

            setFormField(
              fieldKey,
              form[fieldKey].includes(id)
                ? form[fieldKey].filter((x) => x !== id)
                : [...form[fieldKey], id],
            );
          }}
        />
      ) : (
        <small>Choose your room first.</small>
      )}
      <ErrorText message={error} />
    </fieldset>
  );
}

function PartnerForm({
  form,
  errors,
  room,
  busy,
  message,
  setFormField,
  setErrors,
  onSubmit,
  onBack,
}) {
  const toggle = (key, id) => {
    setFormField(
      key,
      form[key].includes(id)
        ? form[key].filter((x) => x !== id)
        : [...form[key], id],
    );
  };

  return (
    <section className="sp-card">
      <h2>Tell us about your studies</h2>

      <form onSubmit={onSubmit} noValidate>
        <Field id="sp-room" label="Your exam room" error={errors.roomId}>
          <select
            id="sp-room"
            value={form.roomId}
            onChange={(e) => setFormField("roomId", e.target.value)}
          >
            <option value="">Choose room</option>
            {ROOMS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </Field>

        <Field id="sp-stage" label="You are" error={errors.stage}>
          <select
            id="sp-stage"
            value={form.stage}
            disabled={!room}
            onChange={(e) => setFormField("stage", e.target.value)}
          >
            <option value="">Choose your stage</option>
            {STAGES.filter((s) => room?.allowedStages.includes(s.id)).map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="sp-age"
          label="Your age"
          error={errors.ageGroup}
          hint="Please answer truthfully. Under-18s are matched only with under-18s and 18–19 year olds."
        >
          <select
            id="sp-age"
            value={form.ageGroup}
            onChange={(e) => setFormField("ageGroup", e.target.value)}
          >
            <option value="">Choose age</option>
            {Object.entries(AGES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>

        <Field id="sp-name" label="Your first name" error={errors.name}>
          <input
            id="sp-name"
            maxLength={60}
            value={form.name}
            onChange={(e) => setFormField("name", e.target.value)}
          />
        </Field>

        <Field
          id="sp-gender"
          label="Your gender"
          hint="Private. Used only for Study Partner."
          error={errors.gender}
        >
          <select
            id="sp-gender"
            value={form.gender}
            onChange={(e) => setFormField("gender", e.target.value)}
          >
            <option value="">Choose</option>
            {Object.entries(GENDERS).map(([v, label]) => (
              <option value={v} key={v}>
                {label}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="sp-gender-pref"
          label="Partner gender preference"
          hint="Optional. A match appears only if both preferences allow it."
        >
          <select
            id="sp-gender-pref"
            value={form.genderPref}
            onChange={(e) => setFormField("genderPref", e.target.value)}
          >
            {Object.entries(PREFERENCES).map(([v, label]) => (
              <option value={v} key={v}>
                {label}
              </option>
            ))}
          </select>
        </Field>

        <fieldset className="sp-field">
          <legend>Your free time slots</legend>
          <small>Choose the times you can study together.</small>
          <ChipPicker
            items={Object.entries(SLOTS)}
            selected={form.timeSlots}
            onToggle={(id) => toggle("timeSlots", id)}
          />
          <label className="sp-check">
            <input
              type="checkbox"
              checked={form.timeFlexible}
              onChange={(e) => {
                setFormField("timeFlexible", e.target.checked);
                setErrors((old) => ({ ...old, timeSlots: "" }));
              }}
            />
            I'm flexible. I can adjust my time for the right partner.
          </label>
          <ErrorText message={errors.timeSlots} />
        </fieldset>

        <Field id="sp-level" label="Your level" error={errors.level}>
          <select
            id="sp-level"
            value={form.level}
            onChange={(e) => setFormField("level", e.target.value)}
          >
            <option value="">Choose level</option>
            {["BEGINNER", "INTERMEDIATE", "ADVANCED"].map((x) => (
              <option key={x} value={x}>
                {x.charAt(0) + x.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </Field>

        <SubjectPicker
          room={room}
          form={form}
          error={errors.subjectsNow}
          setFormField={setFormField}
          setErrors={setErrors}
          fieldKey="subjectsNow"
          label="Which subjects?"
          hint="Choose the subjects you want to study together."
        />

        <SubjectPicker
          room={room}
          form={form}
          error={errors.weakSubjects}
          setFormField={setFormField}
          setErrors={setErrors}
          fieldKey="weakSubjects"
          label="Where do you need help?"
          hint="Choose your weak subjects."
        />

        <SubjectPicker
          room={room}
          form={form}
          error={errors.strongSubjects}
          setFormField={setFormField}
          setErrors={setErrors}
          fieldKey="strongSubjects"
          label="What are you good at?"
          hint="Choose your strong subjects."
        />

        <Field
          id="sp-style"
          label="How do you study best?"
          error={errors.studyStyle}
        >
          <select
            id="sp-style"
            value={form.studyStyle}
            onChange={(e) => setFormField("studyStyle", e.target.value)}
          >
            <option value="">Choose style</option>
            {Object.entries(STYLE).map(([v, label]) => (
              <option key={v} value={v}>
                {label}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="sp-temper"
          label="How do you usually feel while studying?"
          error={errors.temper}
        >
          <select
            id="sp-temper"
            value={form.temper}
            onChange={(e) => setFormField("temper", e.target.value)}
          >
            <option value="">Choose one</option>
            {Object.entries(TEMPER).map(([v, label]) => (
              <option key={v} value={v}>
                {label}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="sp-routine"
          label="When do you usually study?"
          error={errors.routine}
        >
          <select
            id="sp-routine"
            value={form.routine}
            onChange={(e) => setFormField("routine", e.target.value)}
          >
            <option value="">Choose routine</option>
            {ROUTINE.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </Field>

        {[
          ["weakText", "More about where you need help", 200],
          ["strongText", "More about your strengths", 200],
          ["about", "About your study goals", 160],
        ].map(([key, label, limit]) => (
          <Field
            key={key}
            id={`sp-${key}`}
            label={`${label} (optional)`}
            error={errors[key]}
          >
            <textarea
              id={`sp-${key}`}
              maxLength={limit}
              value={form[key]}
              onChange={(e) => setFormField(key, e.target.value)}
              rows={3}
            />
            <small>
              {form[key].length}/{limit}
            </small>
          </Field>
        ))}

        <SafetyBox school={room?.world === "SCHOOL"} />

        <Field id="sp-contact-type" label="Contact type">
          <select
            id="sp-contact-type"
            value={form.contactType}
            onChange={(e) => setFormField("contactType", e.target.value)}
          >
            <option value="GMAIL">Gmail</option>
            <option value="TELEGRAM">Telegram</option>
          </select>
        </Field>

        <Field
          id="sp-contact-value"
          label="Gmail address or Telegram username"
          error={errors.contactValue}
        >
          <input
            id="sp-contact-value"
            value={form.contactValue}
            onChange={(e) => setFormField("contactValue", e.target.value)}
            placeholder={form.contactType === "GMAIL" ? "name@gmail.com" : "@username"}
            autoComplete="off"
          />
        </Field>

        <div className="sp-check">
          <input
            type="checkbox"
            id="sp-accurate"
            checked={form.confirmAccurate}
            onChange={(e) => setFormField("confirmAccurate", e.target.checked)}
          />
          <label htmlFor="sp-accurate">I confirm these details are accurate.</label>
        </div>

        <ErrorText message={errors.confirmAccurate} />
        <ErrorText message={message} />

        <div className="sp-actions">
          <button type="submit" disabled={busy}>
            {busy ? "Sending..." : "See partners"}
          </button>
          <button type="button" className="sp-secondary" onClick={onBack}>
            Back
          </button>
        </div>
      </form>
    </section>
  );
}

function CodeSlip({ code }) {
  return (
    <>
      <div className="sp-big-code">{code}</div>

      <div className="sp-actions sp-justify-center">
        <button
          type="button"
          className="sp-secondary"
          onClick={() => navigator.clipboard?.writeText(code)}
        >
          Copy
        </button>
        <button
          type="button"
          className="sp-secondary"
          onClick={() => makeSlip(code)}
        >
          Download slip
        </button>
        <WhatsAppSave code={code} what="Study Partner" path="/study-partner" />
      </div>
    </>
  );
}

function CodeBox({ code, openCode }) {
  return (
    <section className="sp-card sp-center">
      <h2>Your request code</h2>
      <p>Save this code to check your request status later.</p>

      <CodeSlip code={code} />

      <button type="button" onClick={() => openCode(code)}>
        See my shortlist
      </button>
    </section>
  );
}

function ShortlistCard({
  person,
  status,
  busy,
  requestPartner,
  openReport,
}) {
  return (
    <article className="sp-person">
      <div className="sp-row">
        <div>
          <h3>{person.name}</h3>
          <small>{person.stageLabel}</small>
          {person.ageLabel && (
            <span className="sp-static-chip">Age: {person.ageLabel}</span>
          )}
        </div>
        <span className="sp-badge">{LABELS[person.label] || person.label}</span>
      </div>

      <strong>Why shown</strong>
      <ul>
        {person.reasons?.map((reason, index) => (
          <li key={index}>{reason}</li>
        ))}
      </ul>

      <div className="sp-chips">
        {person.timeSlots?.map((slot) => (
          <span key={slot} className="sp-static-chip">
            {SLOTS[slot] || slot}
          </span>
        ))}
        {person.timeFlexible && (
          <span className="sp-static-chip">Flexible on time</span>
        )}
      </div>

      <p>
        <strong>Study style:</strong>{" "}
        {STYLE[person.studyStyle] || person.studyStyle} ·{" "}
        <strong>While studying:</strong> {TEMPER[person.temper] || person.temper}
      </p>

      <p>
        <strong>Level:</strong> {LEVEL[person.level] || person.level} · <strong>Routine:</strong>{" "}
        {person.routine}
      </p>

      {person.weakText && (
        <p>
          <strong>Needs help:</strong> {person.weakText}
        </p>
      )}

      {person.strongText && (
        <p>
          <strong>Good at:</strong> {person.strongText}
        </p>
      )}

      {person.about && <p>{person.about}</p>}

      <div className="sp-actions">
        <button
          type="button"
          disabled={
            busy ||
            person.iSelected ||
            status.selectionsLeft === 0 ||
            status.status !== "ACTIVE"
          }
          onClick={() => requestPartner(person)}
        >
          {person.iSelected ? "Selected ✓" : "Request partner"}
        </button>

        <button
          type="button"
          className="sp-secondary"
          onClick={() => openReport(person)}
        >
          🚩 Report
        </button>
      </div>
    </article>
  );
}

function ChoseYouCard({ person, status, busy, code, mutate, openReport }) {
  return (
    <article className="sp-person">
      <h3>{person.name}</h3>
      <p>{person.stageLabel}</p>
      {person.ageLabel && (
        <p>
          <strong>Age: {person.ageLabel}</strong>
        </p>
      )}

      {person.reasons?.length > 0 && (
        <p>Why shown: {person.reasons.join(" · ")}</p>
      )}

      {person.state === "NEEDS_YOUR_YES" && (
        <div className="sp-actions">
          <button
            disabled={busy || status.status !== "ACTIVE"}
            onClick={() =>
              mutate(() => api.acceptPartner(code, person.candidateId))
            }
          >
            Yes
          </button>
          <button
            className="sp-secondary"
            disabled={busy || status.status !== "ACTIVE"}
            onClick={() =>
              mutate(() => api.declinePartner(code, person.candidateId))
            }
          >
            Not now
          </button>
        </div>
      )}

      {person.state === "CONTACT_SHOWN" && (
        <Contact item={person} />
      )}

      {person.state === "YOU_DECLINED" && <p>You chose not now.</p>}

      <button
        type="button"
        className="sp-link-button"
        onClick={() => openReport(person)}
      >
        🚩 Report
      </button>
    </article>
  );
}

function MyPickCard({ person, openReport }) {
  return (
    <article className="sp-person">
      <h3>{person.name}</h3>

      {person.state === "WAITING_FOR_THEM" && (
        <>
          <strong>Request sent</strong>
          <p>
            Waiting to see if you both choose each other. No contact has been shared.
          </p>
        </>
      )}

      {person.state === "CONTACT_SHOWN" && (
        <Contact item={person} />
      )}

      {person.state === "DECLINED" && <p>This request was declined.</p>}

      <button
        type="button"
        className="sp-link-button"
        onClick={() => openReport(person)}
      >
        🚩 Report
      </button>
    </article>
  );
}

function StatusView({
  status,
  code,
  urlCode,
  busy,
  message,
  load,
  requestPartner,
  openReport,
  mutate,
  onLeave,
}) {
  // Someone whose contact is already shared is shown below with the contact, so not again in the shortlist
  const connectedIds = new Set(
    [...(status?.selectedMe || []), ...(status?.mySelections || [])]
      .filter((person) => person.state === "CONTACT_SHOWN")
      .map((person) => person.candidateId),
  );
  const shortlist = (status?.shortlist || []).filter(
    (person) => !connectedIds.has(person.candidateId),
  );

  return (
    <>
      <section className="sp-card">
        <div className="sp-row">
          <div>
            <h2>Your partner shortlist</h2>
            <p>Review the list. You decide whom to request.</p>
            <p className="sp-code-small">Request code: {code || urlCode}</p>
          </div>

          <button
            type="button"
            className="sp-secondary"
            onClick={() => load(code || urlCode)}
            disabled={busy}
          >
            Refresh
          </button>
        </div>

        <ErrorText message={message} />
        {busy && <p role="status">Loading...</p>}

        {status && (
          <>
            <p>
              <strong>Remaining picks:</strong> {status.selectionsLeft}
            </p>

            {status.status === "LEFT" && (
              <p className="sp-notice">You have left the pool.</p>
            )}

            {status.status === "FULL" && (
              <p className="sp-notice">
                Your request is full. You can still review its status.
              </p>
            )}

            {status.selectionsLeft === 0 && (
              <p className="sp-notice">
                You've used all your picks for this request.
              </p>
            )}

            {!shortlist.length && (
              <p>
                {connectedIds.size
                  ? "No new matches right now. Your partners are below."
                  : "No partner found yet — check back soon."}
              </p>
            )}

            {shortlist.map((person) => (
              <ShortlistCard
                key={person.candidateId}
                person={person}
                status={status}
                busy={busy}
                requestPartner={requestPartner}
                openReport={openReport}
              />
            ))}
          </>
        )}
      </section>

      {status && (
        <section className="sp-card">
          <h2>People who chose you</h2>

          {!status.selectedMe?.length && <p>No requests to show yet.</p>}

          {status.selectedMe?.map((person) => (
            <ChoseYouCard
              key={person.candidateId}
              person={person}
              status={status}
              busy={busy}
              code={code}
              mutate={mutate}
              openReport={openReport}
            />
          ))}
        </section>
      )}

      {status && (
        <section className="sp-card">
          <h2>Your picks</h2>

          {!status.mySelections?.length && <p>No requests to show yet.</p>}

          {status.mySelections?.map((person) => (
            <MyPickCard
              key={person.candidateId}
              person={person}
              openReport={openReport}
            />
          ))}
        </section>
      )}

      {status?.status === "ACTIVE" && (
        <section className="sp-card">
          <h2>Leave Study Partner</h2>
          <p>You will no longer appear in the pool.</p>
          <button
            type="button"
            className="sp-danger"
            onClick={onLeave}
            disabled={busy}
          >
            Leave pool
          </button>
        </section>
      )}
    </>
  );
}

function ConfirmDialog({ confirm, busy, message, onConfirm, onCancel }) {
  if (!confirm) {
    return null;
  }

  const title =
    confirm.type === "mobile"
      ? "Keep contact safe"
      : confirm.type === "leave"
        ? "Leave Study Partner?"
        : "Send a request?";

  const body =
    confirm.type === "mobile"
      ? "This looks like a mobile number. Are you sure?"
      : confirm.type === "leave"
        ? "Leave Study Partner? You will no longer appear in the pool."
        : `Send a request to ${confirm.person.name}? ${
            confirm.person.mode === "MUTUAL"
              ? "Contact stays private unless you both choose each other."
              : "Contact will be shown right away for this pair."
          }`;

  const confirmLabel =
    confirm.type === "mobile"
      ? "Yes, continue"
      : confirm.type === "leave"
        ? "Leave pool"
        : "Send request";

  return (
    <div className="sp-overlay">
      <section
        className="sp-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sp-confirm-title"
      >
        <h2 id="sp-confirm-title">{title}</h2>
        <p>{body}</p>

        <div className="sp-actions">
          <button type="button" disabled={busy} onClick={onConfirm}>
            {confirmLabel}
          </button>
          <button type="button" className="sp-secondary" onClick={onCancel}>
            {confirm.type === "mobile" ? "Edit contact" : "Cancel"}
          </button>
        </div>

        <ErrorText message={message} />
      </section>
    </div>
  );
}

function ReportDialog({
  report,
  reportReason,
  setReportReason,
  reportNote,
  setReportNote,
  busy,
  message,
  sendReport,
  onCancel,
}) {
  if (!report) {
    return null;
  }

  return (
    <div className="sp-overlay">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="sp-report-title"
        className="sp-dialog"
      >
        <h2 id="sp-report-title">Report {report.name}</h2>

        <form onSubmit={sendReport}>
          <Field id="sp-report-reason" label="Reason">
            <select
              id="sp-report-reason"
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
            >
              {Object.entries(REASONS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>

          <Field id="sp-report-note" label="Note (optional)">
            <textarea
              id="sp-report-note"
              rows={4}
              maxLength={300}
              value={reportNote}
              onChange={(e) => setReportNote(e.target.value)}
            />
            <small>{reportNote.length}/300</small>
          </Field>

          <ErrorText message={message} />

          <div className="sp-actions">
            <button type="submit" disabled={busy}>
              {busy ? "Sending..." : "Send report"}
            </button>
            <button type="button" className="sp-secondary" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default function StudyPartner() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const urlCode = cleanCode(params.get("code") || "");

  const [view, setView] = useState("intro");
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [lookup, setLookup] = useState("");
  const [code, setCode] = useState("");
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [report, setReport] = useState(null);
  const [reportReason, setReportReason] = useState("SPAM");
  const [reportNote, setReportNote] = useState("");
  const [confirm, setConfirm] = useState(null);
  const [mobileConfirmed, setMobileConfirmed] = useState(false);

  const room = ROOMS.find((r) => r.id === form.roomId);

  const setFormField = (key, value) => {
    setForm((old) => ({
      ...old,
      [key]: value,
      ...(key === "roomId"
        ? {
            stage: "",
            subjectsNow: [],
            weakSubjects: [],
            strongSubjects: [],
          }
        : {}),
    }));

    setErrors((old) => ({ ...old, [key]: "" }));

    // Require a new warning if the contact value changes after mobile confirmation.
    if (key === "contactValue") {
      setMobileConfirmed(false);
    }
  };

  async function load(nextCode) {
    setBusy(true);
    setMessage("");
    setStatus(null);
    setView("status");

    try {
      const result = await api.getRequest(nextCode);
      setStatus(result);
      setCode(nextCode);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (urlCode) {
      load(urlCode);
    } else {
      setStatus(null);
      setView("intro");
      setMessage("");
    }
  }, [urlCode]);

  async function submit(e) {
    e.preventDefault();

    const issues = validate(form);
    setErrors(issues);

    if (Object.keys(issues).length) {
      document.querySelector(".sp-error")?.scrollIntoView({ block: "center" });
      return;
    }

    // Show the mobile-number warning only once unless the contact value changes.
    if (isMobile(form.contactValue) && !mobileConfirmed) {
      setConfirm({ type: "mobile" });
      return;
    }

    await create();
  }

  async function create() {
    setBusy(true);
    setMessage("");

    try {
      const { code: newCode } = await api.createRequest({
        ...form,
        name: form.name.trim(),
        contactValue: form.contactValue.trim(),
        confirmAccurate: true,
      });

      saveCode(newCode, "Study Partner");
      setCode(newCode);
      setView("created");
      setConfirm(null);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  function openCode(input) {
    const cleaned = cleanCode(input);

    if (!/^SP-\d{6}$/.test(cleaned)) {
      setMessage("We couldn't find that code. Check and try again.");
      return;
    }

    setMessage("");
    navigate(`/study-partner?code=${encodeURIComponent(cleaned)}`);

    if (urlCode === cleaned) {
      load(cleaned);
    }
  }

  async function mutate(action) {
    setBusy(true);
    setMessage("");

    try {
      await action();
      await load(code);
    } catch (e) {
      setMessage(e.message);
      setBusy(false);
    }
  }

  function requestPartner(person) {
    setConfirm({ type: "select", person });
  }

  async function sendReport(e) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      await api.reportPartner(
        code,
        report.candidateId,
        reportReason,
        reportNote,
      );
      setReport(null);
      setReportNote("");
      await load(code);   // the server hides a reported pair from both students → show that at once
      toast.success("Report sent. You two will not be shown to each other again.");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  const openReport = (person) => {
    setReport(person);
    setReportReason("SPAM");
    setReportNote("");
    setMessage("");
  };

  function handleConfirm() {
    if (confirm.type === "mobile") {
      setMobileConfirmed(true);
      create();
      return;
    }

    if (confirm.type === "leave") {
      setConfirm(null);
      mutate(() => api.leavePool(code));
      return;
    }

    const id = confirm.person.candidateId;
    setConfirm(null);
    mutate(() => api.selectPartner(code, id));
  }

  return (
    <main className="sp-page">
      <header className="sp-head">
        <Link to="/" className="sp-home">
          PadhakuGang
        </Link>
        <h1>Study Partner</h1>
        <p>Find someone preparing for your exam.</p>
      </header>

      {view === "intro" && (
        <Intro
          lookup={lookup}
          setLookup={setLookup}
          message={message}
          openCode={openCode}
          onStart={() => {
            setView("form");
            setMessage("");
          }}
        />
      )}

      {view === "form" && (
        <PartnerForm
          form={form}
          errors={errors}
          room={room}
          busy={busy}
          message={message}
          setFormField={setFormField}
          setErrors={setErrors}
          onSubmit={submit}
          onBack={() => setView("intro")}
        />
      )}

      {view === "created" && <CodeBox code={code} openCode={openCode} />}

      {view === "status" && (
        <StatusView
          status={status}
          code={code}
          urlCode={urlCode}
          busy={busy}
          message={message}
          load={load}
          requestPartner={requestPartner}
          openReport={openReport}
          mutate={mutate}
          onLeave={() => setConfirm({ type: "leave" })}
        />
      )}

      <ConfirmDialog
        confirm={confirm}
        busy={busy}
        message={message}
        onConfirm={handleConfirm}
        onCancel={() => setConfirm(null)}
      />

      <ReportDialog
        report={report}
        reportReason={reportReason}
        setReportReason={setReportReason}
        reportNote={reportNote}
        setReportNote={setReportNote}
        busy={busy}
        message={message}
        sendReport={sendReport}
        onCancel={() => setReport(null)}
      />
    </main>
  );
}

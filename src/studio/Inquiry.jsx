import { useState, useEffect, useRef } from "react";
import { Icon } from "./ui";
import {
  types,
  validate,
  draftFor,
  inbox,
  deliver,
  emptyInquiry,
} from "./contact.js";
import { Verification } from "./Verification.jsx";

export function Inquiry({ data, setData, close, siteKey }) {
  const [token, setToken] = useState("");
  const [attempt, resetWidget] = useState(0);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failure, report] = useState("");
  const [review, setReview] = useState(false);
  const [errors, setErrors] = useState({});
  const [copied, showCopy] = useState("");
  const heading = useRef(null),
    message = useRef(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest(".panel-body")?.scrollTo(0, 0);
  }, [review, sent]);
  function update(e) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value, requestKey: null }));
    setErrors((old) => ({ ...old, [name]: null }));
    showCopy("");
  }
  function field(name) {
    return {
      name,
      id: name,
      value: data[name],
      onChange: update,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? name + "-error" : undefined,
    };
  }
  function error(name) {
    return (
      errors[name] && (
        <span role="alert" className="field-error" id={name + "-error"}>
          {errors[name]}
        </span>
      )
    );
  }
  function submit(e) {
    e.preventDefault();
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      e.currentTarget.elements.namedItem(Object.keys(found)[0])?.focus();
      return;
    }
    if (siteKey && !data.requestKey)
      setData((prev) => ({ ...prev, requestKey: crypto.randomUUID() }));
    setReview(true);
  }
  const kind = types[data.projectType];
  const { brief, url } = draftFor(data);
  function edit() {
    setReview(false);
    setToken("");
    report("");
    showCopy("");
  }
  async function send() {
    if (sending || !token) return;
    setSending(true);
    report("");
    const result = await deliver(data, token, data.requestKey);
    setSending(false);
    if (result.ok) {
      setSent(true);
      setData((current) =>
        current.requestKey === data.requestKey ? emptyInquiry : current,
      );
      return;
    }
    setToken("");
    resetWidget((n) => n + 1);
    if (result.code === "INVALID_INPUT" && result.fieldErrors) {
      const invalid = Object.entries(result.fieldErrors).filter(
        ([key, errors]) => Object.hasOwn(emptyInquiry, key) && errors?.length,
      );
      if (invalid.length) {
        edit();
        setErrors(
          Object.fromEntries(invalid.map(([key, errors]) => [key, errors[0]])),
        );
        requestAnimationFrame(() =>
          document.getElementById(invalid[0][0])?.focus(),
        );
        return;
      }
    }
    report(
      result.code === "SPAM_BLOCKED"
        ? "Please verify your request again."
        : "We couldn’t confirm delivery. Try again or use the email link below.",
    );
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      showCopy("Copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(message.current);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      showCopy("Select and copy the highlighted text.");
    }
  }
  if (sent)
    return (
      <div className="inquiry">
        <h2 ref={heading} tabIndex="-1" id="panel-title">
          Thank you<span>.</span>
        </h2>
        <p role="status">
          Your inquiry is on its way. We’ll reply to the address you provided.
        </p>
        <button type="button" className="pill" onClick={close}>
          Done <Icon name="check" />
        </button>
      </div>
    );
  return (
    <div className="inquiry">
      <h2 id="panel-title" ref={heading} tabIndex="-1">
        {review ? "Your project brief" : "Tell us your idea"}
        <span>.</span>
      </h2>
      {review ? (
        <>
          <p>
            {siteKey
              ? "Check the details before sending your inquiry."
              : "Open this draft in your email app and send it to " +
                inbox +
                "."}
          </p>
          <div className="brief" ref={message}>
            <h3>{kind}</h3>
            <p>{data.message.trim()}</p>
            <p>
              {data.name.trim()}
              <br />
              {data.email.trim()}
            </p>
          </div>
          {siteKey && (
            <Verification siteKey={siteKey} key={attempt} onToken={setToken} />
          )}
          {failure && (
            <p className="failure" role="alert">
              {failure}
            </p>
          )}
          <div className="review-actions">
            <button
              type="button"
              className="text-button"
              disabled={sending}
              onClick={edit}
            >
              <Icon name="edit" /> Edit
            </button>
            <button type="button" className="text-button" onClick={copy}>
              <Icon name={copied === "Copied" ? "check" : "copy"} />{" "}
              {copied === "Copied" ? "Copied" : "Copy brief"}
            </button>
            {siteKey ? (
              <button
                type="button"
                className="pill"
                disabled={!token || sending}
                onClick={send}
              >
                {sending ? "Sending…" : "Send inquiry"} <Icon />
              </button>
            ) : (
              <a className="pill" href={url}>
                Open email app <Icon />
              </a>
            )}
          </div>
          {siteKey && (
            <p className="note">
              <a className="direct" href={url}>
                Email {inbox}
              </a>
            </p>
          )}
          <p role="status" className="note">
            {copied === "Copied" ? "Your brief is on the clipboard." : copied}
          </p>
        </>
      ) : (
        <>
          <p>What would you like to make easier? A rough idea is enough.</p>
          <form onSubmit={submit} noValidate>
            <div className="fields">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input
                  type="text"
                  autoComplete="name"
                  required
                  maxLength="80"
                  {...field("name")}
                />
                {error("name")}
              </div>
              <div className="field">
                <label htmlFor="email">Email address</label>
                <input
                  type="email"
                  autoComplete="email"
                  required
                  maxLength="254"
                  {...field("email")}
                />
                {error("email")}
              </div>
            </div>
            <div className="field">
              <label htmlFor="projectType">What do you need?</label>
              <select required {...field("projectType")}>
                <option value="" disabled>
                  Choose a project type
                </option>
                {Object.entries(types).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
              {error("projectType")}
            </div>
            <div className="field">
              <label htmlFor="message">Tell us a little about it</label>
              <textarea
                rows={4}
                maxLength="3000"
                minLength="20"
                required
                {...field("message")}
                placeholder="What does your team do today, and what would you like to change?"
              />
              {error("message")}
            </div>
            <div className="form-foot">
              <button type="submit" className="pill">
                Review inquiry <Icon name="next" />
              </button>
              <a className="direct" href={"mailto:" + inbox}>
                {inbox}
              </a>
            </div>
          </form>
        </>
      )}
    </div>
  );
}

"use client";

import Image from "next/image";
import { type ReactNode, useId, useRef, useState } from "react";
import styles from "./CallvickDesignSystem.module.css";

const buttonVariants = ["Primary", "Destructive", "Ghost", "Link", "Outline", "Secondary"] as const;
const frameAssets = "/images/callvick/design-system-";
const records = [
  ["Success", "ken99@yahoo.com", "$316.00"],
  ["Success", "abe45@gmail.com", "$242.00"],
  ["Processing", "monserrat44@gmail.com", "$837.00"],
  ["Success", "silas22@gmail.com", "$874.00"],
  ["Failed", "carmella@hotmail.com", "$721.00"],
] as const;
const tableColumns = ["Status", "Email", "Amount"] as const;
const rowsPerPage = 3;

function Card({ title, children, wide = false }: { title: string; children: ReactNode; wide?: boolean }) {
  return (
    <section className={`${styles.card} ${styles.componentCard}`} data-wide={wide}>
      <h3 className={styles.eyebrow}>{title}</h3>
      {children}
    </section>
  );
}

function Inputs() {
  const id = useId();
  const [invalid, setInvalid] = useState(true);
  return (
    <Card title="Form Inputs & Controls">
      <label className={styles.field}>
        Email
        <input className={styles.input} type="email" placeholder="Email" />
      </label>
      <label className={styles.field}>
        Text area
        <textarea className={styles.input} placeholder="Type your message here." rows={2} />
      </label>
      <div className="grid gap-3 min-[450px]:grid-cols-2">
        <label className={styles.field}>
          Select
          <select className={styles.input} defaultValue="Banana">
            {["Apple", "Banana", "Blueberry", "Grapes", "Pineapple"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className={styles.field}>
          Input
          <input className={styles.input} type="file" />
        </label>
      </div>
      <div className={styles.inline}>
        <label className={styles.inline}><input type="checkbox" /> Select item</label>
        <label className={styles.inline}><input className={styles.switch} type="checkbox" role="switch" /> Airplane Mode</label>
      </div>
      <fieldset className={styles.field}>
        <legend className={styles.eyebrow}>Radio group</legend>
        <div className={styles.inline}>
          <label className={styles.inline}><input type="radio" name={id} defaultChecked /> Lorem Ipsum</label>
          <label className={styles.inline}><input type="radio" name={id} /> Lorem Ipsum</label>
        </div>
      </fieldset>
      <label className={styles.field}>
        Slider
        <input type="range" defaultValue={50} />
      </label>
      <label className={styles.field}>
        Email address
        <input
          className={styles.input}
          type="email"
          defaultValue="email"
          required
          aria-invalid={invalid}
          aria-describedby={`${id}-invalid`}
          onChange={(event) => setInvalid(!event.currentTarget.validity.valid)}
        />
        <span id={`${id}-invalid`} className={styles.muted}>Enter your email address.</span>
      </label>
    </Card>
  );
}

function Navigation() {
  const [tab, setTab] = useState("Account");
  const [page, setPage] = useState(1);
  const [bold, setBold] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [menuItem, setMenuItem] = useState("");
  const id = useId();

  return (
    <Card title="Navigation & Tabs">
      <div className={styles.segmented} role="tablist" aria-label="Account settings">
        {["Account", "Password"].map((label) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`${id}-${label}`}
            aria-controls={`${id}-panel`}
            aria-selected={tab === label}
            tabIndex={tab === label ? 0 : -1}
            onClick={() => setTab(label)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              event.preventDefault();
              const other = label === "Account" ? "Password" : "Account";
              setTab(other);
              document.getElementById(`${id}-${other}`)?.focus();
            }}
          >{label}</button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${tab}`}>
        {tab === "Account" ? <input className={styles.input} aria-label="Email" placeholder="Email" type="email" /> :
          <input className={styles.input} aria-label="Password" placeholder="Password" type="password" />}
      </div>
      <div className={styles.inline} role="group" aria-label="Pagination">
        <button className={styles.button} data-variant="ghost" type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
        {[1, 2, 3].map((number) => (
          <button key={number} className={styles.button} data-variant={number === page ? "outline" : "ghost"} type="button" aria-current={number === page ? "page" : undefined} onClick={() => setPage(number)}>{number}</button>
        ))}
        <button className={styles.button} data-variant="ghost" type="button" disabled={page === 3} onClick={() => setPage(page + 1)}>Next</button>
      </div>
      <div className={styles.inline} role="group" aria-label="Toggle group">
        <button className={styles.button} data-variant="outline" type="button" aria-label="Bold" aria-pressed={bold} onClick={() => setBold(!bold)}><strong>B</strong></button>
        <button className={styles.button} data-variant="outline" type="button" aria-label="Underline" aria-pressed={underline} onClick={() => setUnderline(!underline)}><u>U</u></button>
      </div>
      <div className={styles.inline} role="group" aria-label="Menu bar">
        <details className={styles.disclosure}>
          <summary>File</summary>
          <div className="grid gap-1">
            {["New Tab", "New Window", "New Incognito Window", "Print..."].map((label) => (
              <button key={label} type="button" className={styles.button} data-variant="ghost" aria-pressed={menuItem === label} onClick={() => setMenuItem(label)}>{label}</button>
            ))}
          </div>
        </details>
        {["Edit", "View", "Profiles", "Share"].map((label) => (
          <button key={label} type="button" className={styles.button} data-variant="ghost" aria-pressed={menuItem === label} onClick={() => setMenuItem(label)}>{label}</button>
        ))}
      </div>
      <details className={styles.disclosure}>
        <summary>Is it accessible?</summary>
        <p>Yes. It adheres to the WAI-ARIA design pattern.</p>
      </details>
      <details className={styles.disclosure}>
        <summary>My Account</summary>
        <div className={styles.inline}>
          {["Profile", "Billing", "Settings", "Keyboard shortcuts"].map((label) => (
            <button key={label} type="button" className={styles.button} data-variant="ghost" aria-pressed={menuItem === label} onClick={() => setMenuItem(label)}>{label}</button>
          ))}
        </div>
      </details>
    </Card>
  );
}

function DialogExample({ destructive = false }: { destructive?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  return (
    <>
      <button className={styles.button} data-variant="outline" type="button" onClick={() => dialog.current?.showModal()}>
        {destructive ? "Alert dialog" : "Edit profile"}
      </button>
      <dialog className={styles.dialog} ref={dialog} aria-labelledby={`${id}-title`}>
        <h4 id={`${id}-title`} className={styles.groupTitle}>{destructive ? "Are you absolutely sure?" : "Edit profile"}</h4>
        <p className={styles.muted}>{destructive
          ? "This action cannot be undone. This will permanently delete your account and remove your data from our servers."
          : "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}</p>
        <form method="dialog" className={styles.inline}>
          <button className={styles.button} data-variant="outline" type="submit" value="cancel">Cancel</button>
          <button className={styles.button} type="submit" value="confirm">{destructive ? "Continue" : "Save changes"}</button>
        </form>
      </dialog>
    </>
  );
}

function Feedback() {
  const [showToast, setShowToast] = useState(false);
  const tooltipId = useId();

  return (
    <Card title="Feedback & Overlays">
      {[false, true].map((destructive) => (
        <div className={styles.alert} data-destructive={destructive} key={String(destructive)}>
          <div className={styles.inline}>
            <Image src={frameAssets + (destructive ? "alert-destructive.svg" : "alert.svg")} alt="" width={7.86} height={7.86} unoptimized />
            <strong>Heads up!</strong>
          </div>
          <p>You can add components and dependencies to your app using the client.</p>
        </div>
      ))}
      <div className={styles.inline} aria-label="Badges">
        {["primary", "secondary", "destructive", "outline"].map((variant) => (
          <span key={variant} data-variant={variant} className={styles.badge}>Badge</span>
        ))}
      </div>
      <div className={styles.inline}>
        <DialogExample />
        <DialogExample destructive />
        <div className={styles.tooltipAnchor}>
          <button className={styles.button} data-variant="outline" type="button" aria-describedby={tooltipId}>Tooltip</button>
          <span className={styles.tooltip} id={tooltipId} role="tooltip">Add to library</span>
        </div>
        <button className={styles.button} data-variant="outline" type="button" aria-expanded={showToast} onClick={() => setShowToast(!showToast)}>Toast</button>
      </div>
      {showToast && (
        <div className={styles.alert} role="status">
          <strong>Scheduled: Catch up</strong>
          <p>Friday, February 10, 2023 at 5:57 PM</p>
          <button className={styles.button} data-variant="outline" type="button" onClick={() => setShowToast(false)}>Undo</button>
        </div>
      )}
      <details className={styles.disclosure}>
        <summary>Dimensions</summary>
        <p className={styles.muted}>Set the dimensions for the layer.</p>
        <div className="grid grid-cols-2 gap-3">
          {["Width", "Max. Width", "Height", "Max. Height"].map((label) => (
            <label key={label} className={styles.field}>{label}<input className={styles.input} /></label>
          ))}
        </div>
      </details>
    </Card>
  );
}

function DataTable() {
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [shownColumns, setShownColumns] = useState<(typeof tableColumns)[number][]>([...tableColumns]);
  const filtered = records.filter(([, email]) => email.includes(filter.trim().toLowerCase()));
  const visible = filtered.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  return (
    <Card title="Platform Modules" wide>
      <h4 className={styles.groupTitle}>Data table</h4>
      <div className={styles.inline}>
        <input
          className={`${styles.input} flex-1`}
          type="search"
          aria-label="Filter emails"
          placeholder="Filter emails..."
          value={filter}
          onChange={(event) => { setFilter(event.target.value); setPage(0); }}
        />
        <details className={styles.disclosure}>
          <summary>Columns</summary>
          <div className="grid gap-2">
            {tableColumns.map((column) => (
              <label key={column} className={styles.inline}>
                <input
                  type="checkbox"
                  checked={shownColumns.includes(column)}
                  disabled={shownColumns.length === 1 && shownColumns.includes(column)}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    setShownColumns((current) => checked ? [...current, column] : current.filter((value) => value !== column));
                  }}
                />
                {column}
              </label>
            ))}
          </div>
        </details>
      </div>
      <div className={styles.tableFrame} role="region" aria-label="Data table" tabIndex={0}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Select</span></th>
              {tableColumns.filter((column) => shownColumns.includes(column)).map((column) => <th scope="col" key={column}>{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => {
              const email = row[1];
              return (
                <tr key={email}>
                  <td><input type="checkbox" aria-label={`Select ${email}`} checked={selected.includes(email)} onChange={(event) => {
                    const checked = event.target.checked;
                    setSelected((current) => checked ? [...current, email] : current.filter((value) => value !== email));
                  }} /></td>
                  {row.map((value, index) => shownColumns.includes(tableColumns[index]) && <td key={value}>{value}</td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className={`${styles.inline} justify-between`}>
        <p className={styles.muted} aria-live="polite">{selected.length} of {records.length} row(s) selected.</p>
        <div className={styles.inline} role="group" aria-label="Data table pagination">
          <button className={styles.button} data-variant="outline" type="button" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
          <button className={styles.button} data-variant="outline" type="button" disabled={(page + 1) * rowsPerPage >= filtered.length} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      </div>
    </Card>
  );
}

export function CallvickDesignSystemComponents() {
  return (
    <div className={styles.components}>
      <Card title="Buttons & Actions">
        <div className={styles.inline}>
          {buttonVariants.map((variant) => (
            <button key={variant} className={styles.button} type="button" data-variant={variant.toLowerCase()}>{variant}</button>
          ))}
          <button className={styles.button} type="button" aria-label="Icon button">
            <Image src={frameAssets + "icon-button.svg"} alt="" width={7.86} height={7.86} unoptimized />
          </button>
          <button className={styles.button} type="button" disabled>Disabled</button>
        </div>
      </Card>
      <Inputs />
      <Navigation />
      <Feedback />
      <DataTable />
    </div>
  );
}

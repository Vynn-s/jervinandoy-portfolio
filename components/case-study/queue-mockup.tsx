// An authored illustration of a CathedralFlow screen, not a screenshot: every name and entry is made up.
const ROWS = [
  { type: "Baptismal certificate", who: "R. Dela Cruz", when: "Today, 9:12", status: "New" },
  { type: "Mass intention", who: "A. Santos", when: "Today, 8:40", status: "New", selected: true },
  { type: "Wedding schedule", who: "J. and M. Reyes", when: "Yesterday", status: "In review" },
  { type: "Hall reservation", who: "Youth Ministry", when: "Yesterday", status: "With Admin" },
  { type: "Confirmation certificate", who: "L. Garcia", when: "Mon", status: "Approved" },
  { type: "House blessing", who: "P. Lim", when: "Mon", status: "Approved" },
];

const VIEWS = [
  { label: "Requests", count: 6, current: true },
  { label: "In review", count: 1 },
  { label: "With Admin", count: 1 },
  { label: "Approved", count: 2 },
];

const Icon = ({ d }: { d: string }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export function QueueMockup() {
  return (
    <figure className="cs-hero breakout">
      <div
        className="cf"
        role="img"
        aria-label="Illustration of a CathedralFlow request queue as the Parish Secretary sees it: a list of parish requests with their status, and one request open for review with a button to forward it to the Admin."
      >
        <div className="cf-bar">
          <span className="cf-brand">
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 14V7.5L8 3l5 4.5V14z" />
              <path d="M6.5 14v-3a1.5 1.5 0 0 1 3 0v3" />
            </svg>
            CathedralFlow
          </span>
          <span className="cf-search">
            <Icon d="M7 11.25a4.25 4.25 0 1 0 0-8.5 4.25 4.25 0 0 0 0 8.5zM10.25 10.25l3.25 3.25" />
            Search requests
          </span>
          <span className="cf-user">
            <span className="cf-user-role">Parish Secretary</span>
            <span className="cf-avatar">PS</span>
          </span>
        </div>

        <div className="cf-body">
          <div className="cf-side">
            {VIEWS.map((v) => (
              <span key={v.label} className={v.current ? "cf-view is-current" : "cf-view"}>
                {v.label}
                <span className="cf-count">{v.count}</span>
              </span>
            ))}
          </div>

          <div className="cf-main">
            <div className="cf-head">
              <span className="cf-title">Requests</span>
              <span className="cf-tabs">
                <span className="is-current">All</span>
                <span>New</span>
                <span>Mine</span>
              </span>
            </div>
            <div className="cf-table">
              <div className="cf-row cf-row-head">
                <span>Request</span>
                <span className="cf-col-when">Submitted</span>
                <span>Status</span>
              </div>
              {ROWS.map((r) => (
                <div key={r.type} className={r.selected ? "cf-row is-selected" : "cf-row"}>
                  <span className="cf-type">
                    {r.type}
                    <small>{r.who}<span className="cf-when-inline"> · {r.when}</span></small>
                  </span>
                  <span className="cf-col-when">{r.when}</span>
                  <span className={`cf-status is-${r.status.split(" ")[0].toLowerCase()}`}>
                    {r.status === "Approved" && <Icon d="m3.5 8.5 3 3 6-7" />}
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="cf-detail">
            <span className="cf-detail-title">Mass intention</span>
            <span className="cf-detail-sub">From A. Santos · Today, 8:40</span>
            <ol className="cf-steps">
              <li className="is-done">Submitted</li>
              <li className="is-current">Secretary review</li>
              <li>Admin approval</li>
            </ol>
            <dl className="cf-fields">
              <div><dt>Preferred Mass</dt><dd>Sunday, 7:00 AM</dd></div>
              <div><dt>Intention</dt><dd>Thanksgiving</dd></div>
              <div><dt>Attachments</dt><dd>None</dd></div>
            </dl>
            <span className="cf-actions">
              <span className="cf-btn">Add note</span>
              <span className="cf-btn cf-btn-primary">Forward to Admin</span>
            </span>
          </div>
        </div>
      </div>
      <figcaption className="cs-caption">
        Illustration, not a product screenshot. The Parish Secretary&rsquo;s request queue, drawn to show the flow below. The sample entries, request types and fields are invented for this illustration and are not the shipped system.
      </figcaption>
    </figure>
  );
}

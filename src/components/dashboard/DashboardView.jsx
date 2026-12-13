import DashboardLayout from "../../layouts/DashboardLayout.jsx";
import Icon from "../Icons.jsx";

function StatCard({
  label,
  mobileLabel = label,
  value,
  detail,
  icon,
  children,
  kind,
}) {
  return (
    <section className={`dashboard-card stat-card stat-${kind}`}>
      <div className="stat-top">
        <span>
          <span className="desktop-copy">{label}</span>
          <span className="mobile-copy">{mobileLabel}</span>
        </span>
        <span className="stat-icon">
          <Icon name={icon} />
        </span>
      </div>
      <strong className="stat-value">{value}</strong>
      <p>{detail}</p>
      {children}
    </section>
  );
}

function ProgressBar({ progress }) {
  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-label="Learning progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
    >
      <span style={{ width: `${progress}%` }} />
    </div>
  );
}

function LearningProgress({ progress }) {
  return (
    <section className="dashboard-card learning-card">
      <span className="learning-symbol">
        <Icon name="book" />
      </span>
      <div className="learning-description">
        <h2>JavaScript Fundamentals</h2>
        <div className="learning-progress-label">
          <span>Progress</span>
          <strong>{progress}% Completed</strong>
        </div>
        <ProgressBar progress={progress} />
        <p>Module 4: Asynchronous Patterns, Promises &amp; Fetch API</p>
      </div>
      <span className="primary-button preview-cta" aria-disabled="true">
        Continue Learning <Icon name="arrow" />
      </span>
    </section>
  );
}

function StatusTag({ status }) {
  return (
    <span className={`status-tag status-${status.toLowerCase()}`}>
      {status}
    </span>
  );
}

function RecentApplications({ applications, loading, error, onRetry }) {
  const recent = applications.slice(0, 5);

  return (
    <section
      className="dashboard-card recent-card"
      aria-labelledby="recent-title"
    >
      <div className="section-heading">
        <div>
          <h2 id="recent-title">Recent Applications</h2>
          <p>Roles under active review and follow-up.</p>
        </div>
        <span className="text-link" aria-disabled="true">
          View all ›
        </span>
      </div>
      {loading && (
        <p className="data-message" role="status">
          Loading applications…
        </p>
      )}
      {error && (
        <div className="data-message" role="alert">
          <p>{error}</p>
          {onRetry && (
            <button type="button" className="text-link" onClick={onRetry}>
              Try again
            </button>
          )}
        </div>
      )}
      {!loading && !error && recent.length === 0 && (
        <p className="data-message">No applications yet.</p>
      )}
      {recent.length > 0 && (
        <div className="application-table-wrap">
          <table className="application-table">
            <thead>
              <tr>
                <th scope="col">Job Title</th>
                <th scope="col">Company</th>
                <th scope="col">Status</th>
                <th scope="col">Date</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((application) => (
                <tr key={application.id}>
                  <th scope="row">{application.title}</th>
                  <td>{application.company}</td>
                  <td>
                    <StatusTag status={application.status} />
                  </td>
                  <td>{application.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {recent.length > 0 && (
        <ul className="application-list">
          {recent.slice(0, 4).map((application) => (
            <li key={application.id} className="dashboard-card">
              <span className="company-mark" aria-hidden="true">
                {application.company
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
              <div className="application-summary">
                <strong>{application.title}</strong>
                <span>{application.company}</span>
              </div>
              <div className="application-meta">
                <StatusTag status={application.status} />
                <span>{application.date}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function JobPipeline({ pipeline, total, loading, error }) {
  let description = `${total} tracked opportunities`;
  if (loading) description = "Loading applications…";
  if (error) description = "Application counts unavailable";

  return (
    <section className="dashboard-card pipeline-card">
      <div className="section-heading">
        <div>
          <h2>
            <span className="desktop-pipeline-title">Job Pipeline</span>
            <span className="mobile-pipeline-title">Pipeline Snapshot</span>
          </h2>
          <p>{description}</p>
        </div>
        <Icon name="filter" />
      </div>
      <div className="pipeline-bar" aria-hidden="true">
        {pipeline.map(
          ({ name, count, color }) =>
            count > 0 && (
              <span
                key={name}
                style={{ flexGrow: count, backgroundColor: color }}
              />
            ),
        )}
      </div>
      <ul className="pipeline-list">
        {pipeline.map(({ name, count, color }) => (
          <li key={name} style={{ "--status-color": color }}>
            <span className="pipeline-name">{name}</span>
            <strong>{count}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CareerGuidance() {
  return (
    <section className="dashboard-card guidance-card">
      <span className="learning-symbol">
        <Icon name="coach" />
      </span>
      <h2>
        <span className="desktop-pipeline-title">Career Guidance</span>
        <span className="mobile-pipeline-title">
          Need help preparing for a role or interview?
        </span>
      </h2>
      <p className="desktop-copy">
        Get personalized interview advice, suggested curriculum modules, and
        application tips tailored to your goal.
      </p>
      <p className="mobile-copy">
        Get tailored interview advice, study suggestions, and application tips
        based on your roadmap and saved jobs.
      </p>
      <span className="secondary-button preview-cta" aria-disabled="true">
        <Icon name="coach" />
        Ask CareerForge AI Coach
      </span>
    </section>
  );
}

export default function DashboardView({
  profile,
  applications,
  pipeline,
  companies,
  interviews,
  loading = false,
  error,
  onRetry,
}) {
  const total = applications.length;
  const featuredInterview = applications.find(
    (application) => application.status === "Interview",
  );
  const interviewDetail = featuredInterview
    ? `${featuredInterview.company} (${featuredInterview.date})`
    : "No interviews listed";

  return (
    <DashboardLayout profile={profile}>
      <header className="dashboard-welcome">
        <div>
          <p className="dashboard-eyebrow">{profile.path}</p>
          <h1>Welcome back, {profile.firstName}</h1>
          <p>Here’s where you are in your career journey.</p>
        </div>
        <span className="target-pill">
          <Icon name="calendar" />
          Targeting Q4 Placements
        </span>
      </header>
      <div className="stat-grid grid grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Learning Progress"
          mobileLabel="Learning"
          value={`${profile.learning}%`}
          detail="Track Active"
          icon="book"
          kind="learning"
        >
          <ProgressBar progress={profile.learning} />
        </StatCard>
        <StatCard
          label="Jobs Tracked"
          value={loading || error ? "—" : total}
          detail={
            loading || error ? "Awaiting data" : `Across ${companies} companies`
          }
          icon="jobs"
          kind="jobs"
        />
        <StatCard
          label="Interviews"
          value={loading || error ? "—" : interviews}
          detail={loading || error ? "Awaiting data" : interviewDetail}
          icon="calendar"
          kind="interviews"
        />
        <StatCard
          label="Current Plan"
          mobileLabel="Membership"
          value={profile.plan}
          detail={`Renews ${profile.renewal}`}
          icon="badge"
          kind="plan"
        />
      </div>
      <LearningProgress progress={profile.learning} />
      <RecentApplications
        applications={applications}
        loading={loading}
        error={error}
        onRetry={onRetry}
      />
      <JobPipeline
        pipeline={pipeline}
        total={total}
        loading={loading}
        error={error}
      />
      <CareerGuidance />
    </DashboardLayout>
  );
}

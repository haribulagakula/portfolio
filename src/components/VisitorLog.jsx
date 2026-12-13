import { useEffect, useState } from "react";

const VisitorLog = () => {
  const [views, setViews] = useState(null);
  const [visitors, setVisitors] = useState([]);
  const [name, setName] = useState("");
  const [companyOrRole, setCompanyOrRole] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadVisitorData = async () => {
      try {
        const alreadyCounted = sessionStorage.getItem("portfolio_view_counted");
        const url = alreadyCounted
          ? "/api/visitors?skipIncrement=true"
          : "/api/visitors";

        const res = await fetch(url);
        const data = await res.json();

        if (typeof data.views === "number") setViews(data.views);
        if (Array.isArray(data.visitors)) setVisitors(data.visitors);

        if (!alreadyCounted) {
          sessionStorage.setItem("portfolio_view_counted", "true");
        }
      } catch (err) {
        console.error("Failed to load visitor stats:", err);
      }
    };

    if (localStorage.getItem("portfolio_guestbook_signed")) {
      setHasSigned(true);
    }

    loadVisitorData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/visitors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company_or_role: companyOrRole.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save your check-in.");
      } else if (data.visitor) {
        setVisitors((prev) => [data.visitor, ...prev]);
        setName("");
        setCompanyOrRole("");
        setHasSigned(true);
        localStorage.setItem("portfolio_guestbook_signed", "true");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="visitor-log" className="border-b border-neutral-900 pb-20">
      <h2 className="my-20 text-center text-4xl">
        Visitor <span className="text-neutral-500">Log</span>
      </h2>

      <div className="mx-auto max-w-4xl rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 md:p-8 backdrop-blur-sm">
        {/* Top Bar: Description + Live View Counter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
          <div>
            <h3 className="text-lg font-medium text-neutral-100">
              Leave Your Mark
            </h3>
            <p className="text-sm text-neutral-400 mt-1">
              Thanks for visiting! Drop your name below to check in.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30 px-4 py-2.5 w-fit">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-sm text-neutral-300">Total Views:</span>
            <span className="text-lg font-semibold text-cyan-300">
              {views !== null ? views.toLocaleString() : "—"}
            </span>
          </div>
        </div>

        {/* Check-In Form */}
        <div className="py-6 border-b border-neutral-800">
          {hasSigned ? (
            <div className="flex items-center justify-between rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-4 text-sm text-cyan-300">
              <span>✓ Checked in! Thank you for visiting my portfolio.</span>
              <button
                onClick={() => setHasSigned(false)}
                className="ml-4 text-xs underline text-neutral-400 hover:text-cyan-300"
              >
                Sign again
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-12 gap-3">
              <input
                type="text"
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={60}
                required
                className="sm:col-span-5 rounded-lg border border-neutral-800 bg-slate-950/80 px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-500 focus:border-cyan-400 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Company or Role (Optional)"
                value={companyOrRole}
                onChange={(e) => setCompanyOrRole(e.target.value)}
                maxLength={80}
                className="sm:col-span-5 rounded-lg border border-neutral-800 bg-slate-950/80 px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-500 focus:border-cyan-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="sm:col-span-2 rounded-lg bg-cyan-500/20 border border-cyan-500/40 px-5 py-2.5 text-sm font-medium text-cyan-300 hover:bg-cyan-500/30 disabled:opacity-50 transition cursor-pointer"
              >
                {submitting ? "Saving..." : "Check In"}
              </button>
            </form>
          )}
          {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
        </div>

        {/* Visitor Pills */}
        <div className="pt-6">
          <h4 className="mb-4 text-xs font-medium uppercase tracking-wider text-neutral-400">
            Recent Visitors ({visitors.length})
          </h4>

          {visitors.length === 0 ? (
            <p className="text-sm text-neutral-500">
              No check-ins yet—be the first to sign above!
            </p>
          ) : (
            <div className="flex flex-wrap gap-2.5 max-h-56 overflow-y-auto pr-1">
              {visitors.map((visitor) => (
                <div
                  key={visitor.id}
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-slate-950/70 px-3.5 py-2 text-sm"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-semibold text-cyan-300">
                    {visitor.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="font-medium text-neutral-200">
                    {visitor.name}
                  </span>
                  {visitor.company_or_role && (
                    <span className="text-xs text-neutral-400">
                      • {visitor.company_or_role}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VisitorLog;

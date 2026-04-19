import { useState } from "react";

export default function EnrolForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    goal: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Full name is required";
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      nextErrors.email = "Enter a valid email address";
    }

    if (form.goal.trim().length < 10) {
      nextErrors.goal = "Goal must be at least 10 characters";
    }

    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        goal: "",
      });

      setTimeout(() => setSubmitted(false), 3000);
    }
  }

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <div className="mb-4">
        <p className="text-sm text-slate-500 dark:text-slate-300">
          Interactive Form
        </p>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          Quick Enrolment
        </h3>
      </div>

      {submitted && (
        <div className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
          Enrolment submitted successfully.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Full Name
          </label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            placeholder="Enter your full name"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          />
          {errors.name && (
            <p className="mt-2 text-sm text-rose-500">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            placeholder="Enter your email"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          />
          {errors.email && (
            <p className="mt-2 text-sm text-rose-500">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="goal"
            className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Learning Goal
          </label>
          <textarea
            id="goal"
            rows="4"
            value={form.goal}
            onChange={(e) =>
              setForm({
                ...form,
                goal: e.target.value,
              })
            }
            placeholder="Describe what you want to achieve"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          />
          {errors.goal && (
            <p className="mt-2 text-sm text-rose-500">{errors.goal}</p>
          )}
        </div>

        <button className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white">
          Submit Enrolment
        </button>
      </form>
    </div>
  );
}
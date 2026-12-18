export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export const SEEKER_PLANS = [
  { id: "free", name: "Free", price: 0, features: ["Browse & save up to 10 jobs", "Apply to up to 3 jobs/month", "Basic profile", "Email alerts"] },
  { id: "pro", name: "Pro", price: 19, features: ["Apply to up to 30 jobs/month", "Unlimited saved jobs", "Application tracking", "Salary insights"] },
  { id: "premium", name: "Premium", price: 39, features: ["Unlimited applications", "Profile boost to recruiters", "Early access to new jobs", "Priority support"] },
];

export const RECRUITER_PLANS = [
  { id: "free", name: "Free", price: 0, features: ["Up to 3 active job posts", "Basic applicant management", "Standard listing visibility"] },
  { id: "growth", name: "Growth", price: 49, features: ["Up to 10 active job posts", "Applicant tracking", "Basic analytics", "Email support"] },
  { id: "enterprise", name: "Enterprise", price: 149, features: ["Up to 50 active job posts", "Advanced analytics", "Featured listings", "Team collaboration", "Priority support"] },
];

export const demoJobs = [
  { _id: "demo1", title: "Frontend Developer (React)", company: "TechNova", location: "Dhaka, Bangladesh", type: "Full-time", category: "Engineering", salaryMin: 60000, salaryMax: 90000, currency: "BDT", status: "active", description: "Build modern web interfaces with React and Next.js.", responsibilities: "Build UI components, work with APIs, write clean code.", requirements: "React, JavaScript, Tailwind CSS experience." },
  { _id: "demo2", title: "Backend Developer (Node.js)", company: "FinEdge", location: "Remote", type: "Remote", category: "Engineering", salaryMin: 80000, salaryMax: 120000, currency: "BDT", status: "active", description: "Build APIs with Node.js, Express and MongoDB.", responsibilities: "Design REST APIs, database modeling, testing.", requirements: "Node.js, Express, MongoDB." },
  { _id: "demo3", title: "UI/UX Designer", company: "PixelWorks", location: "Chattogram, Bangladesh", type: "Full-time", category: "Design", salaryMin: 50000, salaryMax: 75000, currency: "BDT", status: "active", description: "Design beautiful product experiences.", responsibilities: "Wireframes, prototypes, design systems.", requirements: "Figma, portfolio required." },
];

export const demoCompanies = [
  { _id: "demo-c1", name: "TechNova", industry: "Developer Tools", location: "Dhaka, Bangladesh", employeeCount: "51-200", status: "approved", description: "Building developer tools for modern teams.", openJobs: 1 },
  { _id: "demo-c2", name: "FinEdge", industry: "Fintech", location: "Dhaka, Bangladesh", employeeCount: "11-50", status: "approved", description: "Fintech products for Bangladesh.", openJobs: 1 },
  { _id: "demo-c3", name: "PixelWorks", industry: "AI", location: "Chattogram, Bangladesh", employeeCount: "11-50", status: "approved", description: "AI-powered design studio.", openJobs: 1 },
];

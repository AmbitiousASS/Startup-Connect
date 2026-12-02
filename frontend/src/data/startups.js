import zepto from "../assets/logos/zepto.svg";
import razorpay from "../assets/logos/razorpay.svg";
import groww from "../assets/logos/groww.svg";

const startups = [
  {
    id: 1,
    name: "Zepto",
    logo: zepto,
    industry: "Quick Commerce",
    location: "Bengaluru",
    interns: 12,
    stipend: "₹25,000/month",
    duration: "6 Months",
    workMode: "Hybrid",
    website: "https://www.zeptonow.com",
    description:
      "Work on one of India's fastest-growing quick commerce platforms."
  },

  {
    id: 2,
    name: "Razorpay",
    logo: razorpay,
    industry: "FinTech",
    location: "Bengaluru",
    interns: 8,
    stipend: "₹30,000/month",
    duration: "6 Months",
    workMode: "On-site",
    website: "https://razorpay.com",
    description:
      "Build payment infrastructure used by millions of businesses."
  },

  {
    id: 3,
    name: "Groww",
    logo: groww,
    industry: "FinTech",
    location: "Bengaluru",
    interns: 10,
    stipend: "₹28,000/month",
    duration: "5 Months",
    workMode: "Remote",
    website: "https://groww.in",
    description:
      "Help build India's leading investment platform."
  },
];

export default startups;
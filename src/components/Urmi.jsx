"use client";
import { useState } from "react";
import FadeUp from "./FadeUp";

export default function FAQ() {
  const faqs = [
    {
      question: "Do you offer in-person and telehealth sessions?",
      answer:
        "Yes. I offer in-person therapy from my Santa Monica office, as well as secure telehealth sessions for clients located anywhere in California."
    },
    {
      question: "What issues do you specialize in?",
      answer:
        "I specialize in anxiety, panic, trauma, burnout, and perfectionism. Many of my clients feel outwardly functional while internally overwhelmed, exhausted, or stuck in overthinking."
    },
    {
      question: "Who do you typically work with?",
      answer:
        "I primarily work with adults, including high-achieving professionals, creatives, and individuals navigating chronic stress, anxiety, or the effects of past experiences."
    },
    {
      question: "Are sessions available in California only?",
      answer:
        "Yes. Telehealth sessions are available to clients who are physically located in California, in accordance with licensing regulations."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <FadeUp>
    <section className="p-10 bg-[#f7bea9]/20 mx-auto">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-[#604f71] mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-[#807094]/20 rounded-xl bg-white overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex justify-between items-center px-6 py-5 text-left"
              >
                <span className="font-medium text-[#604f71]">
                  {faq.question}
                </span>
                <span className="text-[#807094] text-xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-700 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
    </FadeUp>
  );
}

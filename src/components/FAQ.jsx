import React, { useState } from "react";

const faqs = [
  {
    question: "Do plumbers deal with heating?",
    answer:
      "Some of our local plumbers are also gas registered and experienced working on heating systems, bathrooms and kitchens.",
  },
  {
    question: "Do you charge a call out fee?",
    answer:
      "Yes, depending on the location and time, a call-out fee may apply. Please contact us for details.",
  },
  {
    question: "How quickly can your company send out an engineer?",
    answer:
      "We usually aim to send an engineer the same day or within 24 hours, depending on availability.",
  },
  {
    question: "What should I do if I get a water leak?",
    answer:
      "Turn off the main water supply immediately and contact our emergency plumbing service for urgent assistance.",
  },
];

const Accordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className=" mx-auto max-w-4xl px-4">
      <h2 className="text-2xl font-bold text-center mb-6">
        Frequently asked questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b pb-2">
            <button
              onClick={() => toggleAccordion(index)}
              className="flex justify-between items-center w-full text-left font-medium text-lg py-2"
            >
              {faq.question}
              <span className="ml-2">
                {openIndex === index ? "▲" : "▼"}
              </span>
            </button>
            {openIndex === index && (
              <p className="mt-2 text-gray-600">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Accordion;

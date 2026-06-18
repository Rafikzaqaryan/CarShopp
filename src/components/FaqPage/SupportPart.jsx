import { useState } from "react";
import FaqAccordion from "./FaqAccordion";
import { faqs } from "../../data/Data";

export default function SupportPart() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, idx) => (
        <FaqAccordion
          key={idx}
          faq={faq}
          idx={idx}
          isOpen={openIndex === idx}
          toggleAccordion={toggleAccordion}
        />
      ))}
    </div>
  );
}

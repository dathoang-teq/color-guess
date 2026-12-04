import type { FC } from "react";

import {
  PLL_RECOGNITION_SECTIONS,
  PLL_RECOGNITION_TITLE,
} from "@/constants/PllRecognition";

const PllRecognition: FC = () => {
  return (
    <div className="-m-4 h-[calc(100vh-132px)] overflow-hidden md:m-0 md:h-[calc(100vh-20rem)]">
      <h1 className="mb-8 text-center text-3xl font-bold">
        {PLL_RECOGNITION_TITLE}
      </h1>

      <div className="h-[calc(100vh-200px)] overflow-auto scroll-auto md:h-[calc(100vh-350px)]">
        {PLL_RECOGNITION_SECTIONS.map((section) => (
          <section key={section.title} className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-blue-800">
              {section.title}
            </h2>

            {section.cases.map((pllCase, caseIndex) => (
              <div key={pllCase.title ?? caseIndex} className="mb-4">
                {pllCase.title && (
                  <h3 className="mb-1 font-semibold">{pllCase.title}</h3>
                )}
                <ul className="list-disc pl-6">
                  {pllCase.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
};

export default PllRecognition;

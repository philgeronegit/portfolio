import { VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

interface ExperienceCardProps {
  isDarkMode: boolean;
  experience: {
    company_name: string;
    date: string;
    icon: string;
    iconBg: string;
    link?: string;
    points: string[];
    title: string;
  };
}

const ExperienceCard = ({ isDarkMode, experience }: ExperienceCardProps) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: isDarkMode ? "#151030" : "#111827",
        color: "#fff",
      }}
      contentArrowStyle={{ borderRight: "7px solid #232631" }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className="flex size-full items-center justify-center">
          <img
            src={experience.icon}
            alt={experience.company_name}
            className="size-3/5 object-contain"
          />
        </div>
      }
    >
      <div>
        <h3 className="text-[24px] font-bold text-white">{experience.title}</h3>
        <p
          className="text-[16px] font-semibold text-secondary"
          style={{ margin: 0 }}
        >
          {experience.company_name}
        </p>
      </div>

      <ul className="ml-5 mt-5 list-disc space-y-2">
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="pl-1 text-[14px] tracking-wider text-white"
          >
            {point}
          </li>
        ))}
        {experience.link ? (
          <a
            href={experience.link}
            rel="noreferrer"
            className="flex justify-center bg-gradient-to-r from-[#2f80ed] to-[#56ccf2] bg-clip-text"
            target="_blank"
          >
            {experience.link}
          </a>
        ) : (
          <br />
        )}
      </ul>
    </VerticalTimelineElement>
  );
};

export default ExperienceCard;

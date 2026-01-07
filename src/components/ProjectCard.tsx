import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { demo, github } from "../assets";
import { fadeIn } from "../utils/motion";
import "./Project.css";

interface ProjectCardProps {
  description: string;
  image: string;
  index: number;
  name: string;
  source_code_link?: string;
  source_link?: string;
  tags: { name: string; color: string }[];
}

const ProjectCard = ({
  description,
  image,
  index,
  name,
  source_code_link,
  source_link,
  tags,
}: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, transform: "translateY(50px)" }}
      whileInView={{ opacity: 1, transform: "none" }}
      variants={fadeIn("up", "spring", index * 0.5, 0.75)}
      viewport={{ once: false, amount: 0.8 }}
    >
      <Tilt
        tiltMaxAngleX={10}
        tiltMaxAngleY={10}
        scale={1.1}
        transitionSpeed={450}
        className="h-[400px] w-full rounded-2xl bg-gray-700 p-5 sm:w-[330px] dark:bg-cyan"
      >
        <div className="Box1 relative h-[180px] w-full">
          <img
            src={image}
            alt="project_image"
            className="image size-full rounded-2xl object-cover"
          />

          <div
            className="absolute inset-0 flex justify-center"
            style={{ alignItems: "center" }}
          >
            <h3 className="text-[16px] font-bold text-black">{name}</h3>
          </div>

          <div className="title absolute inset-0 flex justify-end">
            {source_link && (
              <div
                onClick={() => window.open(source_link, "_blank")}
                className="m-2 flex size-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#434343] to-[#000000]"
              >
                <img
                  src={demo}
                  alt="source code"
                  className="size-1/2 object-contain"
                />
              </div>
            )}
            {source_code_link && (
              <div
                onClick={() => window.open(source_code_link, "_blank")}
                className="m-2 flex size-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#434343] to-[#000000]"
              >
                <img
                  src={github}
                  alt="source code"
                  className="size-1/2 object-contain"
                />
              </div>
            )}
          </div>
        </div>

        <div className="mt-5">
          <p
            className="mt-2 text-[14px] text-secondary"
            style={{ textAlign: "justify" }}
          >
            {description}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

export default ProjectCard;

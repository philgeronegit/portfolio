import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { fadeIn } from "../utils/motion";

interface FormationCardProps {
  index: number;
  branch: string;
  name: string;
  degree: string;
  year: string;
  image: string;
}

const FormationCard = ({
  index,
  branch,
  name,
  degree,
  year,
  image,
}: FormationCardProps) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.7, 0.75)}
    className="xs:w-[320px] w-96 rounded-3xl bg-gray-700 p-1 dark:bg-rich-black"
  >
    <Tilt
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      scale={1.1}
      transitionSpeed={450}
      className="p-6"
    >
      <div className="mt-7 flex flex-col items-center justify-between gap-1">
        <img
          src={image}
          alt={`feedback_by-${name}`}
          width="80"
          height="80"
          className="rounded-full object-cover"
        />
        <div className="mt-3 flex flex-1 flex-col">
          <p className="text-center text-[16px] font-medium text-white">
            <span className="bg-gradient-to-r from-[#2f80ed] to-[#56ccf2] bg-clip-text text-center text-transparent">
              {name}
            </span>
          </p>
          <p className="mt-1 text-center text-[12px] text-secondary">{year}</p>
        </div>
      </div>

      <p className="text-[48px] font-black text-white"></p>

      <div className="mt-1">
        <p className="text-center text-[18px] tracking-wider text-white">
          {degree}
        </p>
        <p className="mt-3 bg-gradient-to-r from-[#ec008c] to-[#fc6767] bg-clip-text text-center text-transparent">
          {branch}
        </p>
      </div>
    </Tilt>
  </motion.div>
);

export default FormationCard;

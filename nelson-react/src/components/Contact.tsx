import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FaTiktok, FaTwitter } from "react-icons/fa6";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { TbFileFilled, TbHandFingerDown } from "react-icons/tb";
import { downloadCV } from "../data/profile";

export function Contact() {
  return (
    <section className="content contact" id="contact">
      <div className="wrap">
        <div className="mono">
          <span className="accent">04</span> / Let's connect
        </div>
        <h2>
          Good ideas deserve
          <br />
          <span className="outline">great interfaces</span>
          <span className="accent">.</span>
        </h2>
        <p>
          I welcome conversations about frontend roles, meaningful
          collaborations and opportunities to build better digital products.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <a
              className="btn"
              href="https://github.com/Nellyblaze"
              rel="noopener"
              target="_blank"
            >
              Connect via GitHub <FaGithub />
            </a>
          </div>
          <div>
            <a
              className="btn"
              href="https://x.com/Nelson58151127"
              rel="noopener"
              target="_blank"
            >
              Connect via Twitter <FaTwitter />
            </a>
          </div>
          <div>
            <a
              className="btn"
              href="mailto:Nellyblaze828@gmail.com?subject=Let%27s%20connect%20-%20Portfolio"
            >
              Connect via Email <MdOutlineAlternateEmail />
            </a>
          </div>
          <div>
            <a
              className="btn"
              href="https://github.com/Nellyblaze"
              rel="noopener"
              target="_blank"
            >
              Connect via LinkedIn <FaLinkedin />
            </a>
          </div>
          <div>
            <a
              className="btn"
              href="https://www.tiktok.com/@nellyblaze28?_r=1&_t=ZS-9CDW4zelpvo"
              rel="noopener"
              target="_blank"
            >
              Connect via Tiktok <FaTiktok />
            </a>
          </div>
          <div>
            <a
              className="btn"
              href="https://whatsapp.com/dl/code=lcOHU2ceKT?mode=tac"
              rel="noopener"
              target="_blank"
            >
              Connect via Whatsapp <FaWhatsapp />
            </a>
          </div>
        </div>
        <div className="mt-20">
          <h3 className="flex items-center gap-2 text-2xl font-semibold text-white mb-6">
            Want to see my full experience? <TbHandFingerDown />
          </h3>
          <p className="text-gray-400 mt-2">
            Grab a copy of my CV for all the details.
          </p>
        </div>
        <button
          className="shrink-0 inline-flex items-center gap-2 bg-[#ccff00] text-black font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform duration-300"
          onClick={() => downloadCV()}
        >
          Download CV <TbFileFilled />
        </button>
      </div>
    </section>
  );
}

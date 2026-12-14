import { asset } from "../data/profile";
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-brand">
          <a aria-label="Nelson home" href="#home">
            <img
              alt="Nelson — Frontend Developer"
              src={asset("logo-full.png")}
            />
          </a>
          <span>
            © <span>{new Date().getFullYear()}</span> Chukwuemeka Nelson
          </span>
        </div>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

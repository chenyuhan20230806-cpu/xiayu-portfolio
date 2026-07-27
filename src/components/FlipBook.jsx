import { useState } from "react";
import page1 from "../../网页画册/画册/1.jpg";
import page2 from "../../网页画册/画册/2.jpg";
import page3 from "../../网页画册/画册/3.jpg";
import page4 from "../../网页画册/画册/4.jpg";
import page5 from "../../网页画册/画册/5.jpg";
import page6 from "../../网页画册/画册/6.jpg";
import page7 from "../../网页画册/画册/7.jpg";
import cover1 from "../../网页画册/书封/6张/1.png";
import cover2 from "../../网页画册/书封/6张/2.png";
import cover3 from "../../网页画册/书封/6张/3.png";
import cover4 from "../../网页画册/书封/6张/4.png";
import cover5 from "../../网页画册/书封/6张/5.png";
import cover6 from "../../网页画册/书封/6张/6.png";
import collage1 from "../../网页画册/书封/3张/1.jpg";
import collage2 from "../../网页画册/书封/3张/2.jpg";
import collage3 from "../../网页画册/书封/3张/3.jpg";
import webLongImage from "../../网页画册/书封/1张/全页面-1.jpg";
import "./FlipBook.css";

const pages = [page1, page2, page3, page4, page5, page6, page7];
const coverCards = [
  { src: cover1, dotColors: ["#e5ae95", "#e99571"] },
  { src: cover2, dotColors: ["#d7b6cd", "#dc9297"] },
  { src: cover3, dotColors: ["#8eafd3", "#eea6a4"] },
  { src: cover4, dotColors: ["#8fc37f", "#f1bd6e"] },
  { src: cover5, dotColors: ["#e6b653", "#dc8b4c"] },
  { src: cover6, dotColors: ["#c19bbb", "#e7cde3"] },
];

function FlipBook() {
  const [pageIndex, setPageIndex] = useState(0);

  const previousPage = () => setPageIndex((current) => Math.max(0, current - 1));
  const nextPage = () => setPageIndex((current) => Math.min(pages.length - 1, current + 1));

  return (
    <section className="flip-book" aria-label="网页画册翻页书">
      <h2 className="flip-book-title">
        <img
          className="flip-book-title-tape"
          src="/assets/title-tape-transparent.png"
          alt=""
          aria-hidden="true"
        />
        <span>宣传画册</span>
      </h2>
      <div className="flip-book-artboard">
        <img
          className="flip-book-sticker"
          src="/assets/sparkles-transparent.png"
          alt=""
          aria-hidden="true"
        />
        <img
          className="flip-book-cat-sticker"
          src="/assets/sparkle-single-transparent.png"
          alt=""
          aria-hidden="true"
        />
        <div className="flip-book-stage">
          <div className="flip-book-pages">
            {pages.map((src, index) => (
              <article
                key={src}
                className={`flip-book-page${index < pageIndex ? " is-turned" : ""}`}
                style={{ zIndex: pages.length - index }}
                aria-hidden={index !== pageIndex}
              >
                <img className="flip-book-page-image" src={src} alt={`网页画册第 ${index + 1} 页`} />
              </article>
            ))}
          </div>
        </div>
        <div className="flip-book-controls">
          <button type="button" onClick={previousPage} disabled={pageIndex === 0} aria-label="上一页">←</button>
          <button type="button" onClick={nextPage} disabled={pageIndex === pages.length - 1} aria-label="下一页">→</button>
        </div>
      </div>
      <h2 className="flip-book-title flip-book-title-bottom">
        <img
          className="flip-book-title-tape"
          src="/assets/title-tape-transparent.png"
          alt=""
          aria-hidden="true"
        />
        <span>书籍封面</span>
      </h2>
      <div className="flip-book-cover-collage" aria-label="书籍封面场景展示">
        <img className="flip-book-cover-collage-image is-top" src={collage1} alt="书籍封面场景一" />
        <img className="flip-book-cover-collage-image is-bottom" src={collage2} alt="书籍封面场景二" />
        <img className="flip-book-cover-collage-image is-tall" src={collage3} alt="书籍封面场景三" />
      </div>
      <div className="flip-book-cover-grid" aria-label="书籍封面展示">
        {coverCards.map(({ src, dotColors }, index) => (
          <figure className="flip-book-cover-card" key={src}>
            <div className="flip-book-cover-dots" aria-hidden="true">
              {dotColors.map((color) => (
                <span className="flip-book-cover-dot" style={{ backgroundColor: color }} key={color} />
              ))}
            </div>
            <img className="flip-book-cover-image" src={src} alt={`书籍封面 ${index + 1}`} />
          </figure>
        ))}
      </div>
      <h2 className="flip-book-title flip-book-title-bottom flip-book-title-web">
        <img
          className="flip-book-title-tape"
          src="/assets/title-tape-transparent.png"
          alt=""
          aria-hidden="true"
        />
        <span>公司网页平面</span>
      </h2>
      <div className="flip-book-web-browser" aria-label="公司网页平面浏览器窗口">
        <div className="flip-book-web-browser-bar" aria-hidden="true">
          <span className="flip-book-web-browser-dot is-red" />
          <span className="flip-book-web-browser-dot is-yellow" />
          <span className="flip-book-web-browser-dot is-green" />
          <span className="flip-book-web-browser-address">company-web.design</span>
        </div>
        <div className="flip-book-web-browser-viewport">
          <img src={webLongImage} alt="公司网页平面长图" />
        </div>
      </div>
    </section>
  );
}

export default FlipBook;

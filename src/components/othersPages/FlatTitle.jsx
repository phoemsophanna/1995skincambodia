import React from "react";

export default function FlatTitle({title, desc}) {
  return (
    <section className="flat-spacing-9">
      <div className="container">
        <div className="flat-title my-0">
          <span className="title">{title}</span>
          <p className="sub-title text_black-2" dangerouslySetInnerHTML={{__html: desc}}></p>
        </div>
      </div>
    </section>
  );
}

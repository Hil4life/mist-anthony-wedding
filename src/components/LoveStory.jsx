export default function LoveStory({ story }) {
  return <div className="story-list">{story.map((item, index) => <article className="story-item" key={item.title}><div className="story-number">0{index + 1}</div><div className="story-copy"><span className="eyebrow">{item.date}</span><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div>;
}

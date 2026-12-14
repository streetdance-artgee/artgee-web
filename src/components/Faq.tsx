import { faq } from "@/data/faq";

// details 요소를 써서, 접힌 상태에서도 답변 글이 문서 안에 그대로 들어 있다.
export default function Faq() {
  return (
    <div className="faq">
      {faq.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>
            <h3 style={{ font: "inherit" }}>{f.q}</h3>
          </summary>
          <p className="a">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

// 실제 사진을 넣기 전까지 자리를 잡아 두는 틀. public 폴더의 같은 경로에 사진을 넣고
// 이 컴포넌트를 <img src=... alt=... /> 로 바꾸면 된다.
export default function ImageSlot({ src, alt, ratio = "16 / 9" }: { src: string; alt: string; ratio?: string }) {
  return (
    <div className="slot" role="img" aria-label={alt} style={{ aspectRatio: ratio }}>
      <span>
        사진 자리
        <br />
        <code>public{src}</code>
        <br />
        {alt}
      </span>
    </div>
  );
}

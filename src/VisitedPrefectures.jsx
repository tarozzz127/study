import { PREFECTURES } from "./lib/prefectures.js";

export default function VisitedPrefectures({ visited }) {
  const total = PREFECTURES.length;
  const remaining = total - visited.length;

  return (
    <section className="prefecture-journey" aria-label="行った都道府県">
      <div className="prefecture-journey-overview">
        <div className="prefecture-journey-count">
          <h2>行った都道府県</h2>
          <p aria-live="polite" aria-atomic="true">
            <strong>{visited.length}</strong> / {total}
          </p>
        </div>
        <div className="prefecture-journey-progress">
          <p>
            {remaining === 0
              ? "全国に、あなたの足あとがそろいました！"
              : `全国まで、あと ${remaining} 都道府県`}
          </p>
          <progress
            value={visited.length}
            max={total}
            aria-label="行った都道府県の達成度"
          />
          <small>思い出を置くと自動でカウント。同じ県は1つに数えます。</small>
        </div>
      </div>
      <details className="prefecture-journey-details">
        <summary>行った都道府県をみる（{visited.length}）</summary>
        {visited.length > 0 ? (
          <ul>
            {visited.map((prefecture) => (
              <li key={prefecture.id}>{prefecture.name}</li>
            ))}
          </ul>
        ) : (
          <p>行った場所にパーツを置くと、ここに県名が並びます。</p>
        )}
      </details>
    </section>
  );
}

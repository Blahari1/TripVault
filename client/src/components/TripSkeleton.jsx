import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function TripSkeleton() {
  return (
    <article className="trip-card skeleton-card">
      <Skeleton height={230} />

      <div className="trip-content">
        <Skeleton width="65%" height={25} />

        <div style={{ marginTop: "10px" }}>
          <Skeleton width="40%" height={16} />
        </div>

        <div style={{ marginTop: "10px" }}>
          <Skeleton width="75%" height={16} />
        </div>

        <div style={{ marginTop: "10px" }}>
          <Skeleton width="30%" height={16} />
        </div>

        <div className="skeleton-buttons" style={{ marginTop: "18px" }}>
          <Skeleton width={70} height={38} />
          <Skeleton width={70} height={38} />
          <Skeleton width={70} height={38} />
        </div>
      </div>
    </article>
  );
}

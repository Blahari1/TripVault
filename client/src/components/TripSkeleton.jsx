import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function TripSkeleton() {
  return (
    <div className="trip-card">
      <Skeleton height={220} />
      <div style={{ padding: "20px" }}>
        <Skeleton height={28} />
        <Skeleton width={180} />
        <Skeleton count={3} />
      </div>
    </div>
  );
}

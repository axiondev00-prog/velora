
import "./StatCard.css";

function StatCard({ title, value, icon, description, color }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div>
          <p>{title}</p>
          <h2>{value}</h2>
        </div>

        <div
          className="stat-card-icon"
          style={{ background: color }}
        >
          {icon}
        </div>
      </div>

      <div className="stat-card-bottom">
        <span>{description}</span>
      </div>
    </div>
  );
}

export default StatCard;

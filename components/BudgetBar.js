import { formatMoney } from "@/lib/helpers";

export default function BudgetBar({ category, spent, budget }) {
  const safeBudget = budget > 0 ? budget : 0;
  const percent = safeBudget > 0 ? Math.round((spent / safeBudget) * 100) : 0;

  let status = "good";
  if (percent >= 100) status = "over";
  else if (percent >= 75) status = "close";

  return (
    <div className="budget">
      <div className="budget-label">
        <span>{category}</span>
        <span className="muted">
          {formatMoney(spent)} of {formatMoney(safeBudget)}
        </span>
      </div>
      <div className="budget-track">
        <div
          className={`budget-fill ${status}`}
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>
    </div>
  );
}
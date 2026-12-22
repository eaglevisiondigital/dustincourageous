import { useState } from "react";
import paidTiers from "../../../shared/club-membership-tiers.json";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const money = (cents: number) => currency.format(cents / 100);
const first = paidTiers.find(t => t.churchBand === "first")!;
const repeat = paidTiers.find(t => t.churchBand === "repeat")!;
const church = paidTiers.find(t => t.sku === "CLUB-MINISTRY")!;

export function PaidMembershipTiers() {
  const [count, setCount] = useState("0");
  const kids = Number(count);
  const extra = kids === 0 ? 0 : kids <= first.kids ? first.cents : Math.ceil(kids / repeat.kids) * repeat.cents;
  const valid = /^\d+$/.test(count) && Number.isSafeInteger(church.cents + extra);
  return (
    <>
      <p className="settings-note">Dustin Courageous LLC offers these monthly plans. Paid enrollment hasn’t opened yet.</p>
      <div className="membership-plan-grid">
        {paidTiers.map(tier => (
          <article className="membership-plan-card" key={tier.sku}>
            <h3>{tier.option}</h3>
            <strong>{money(tier.cents)} / month</strong>
            <p>{tier.terms}</p>
          </article>
        ))}
      </div>
      <h3>Church plans</h3>
      <p>When enrollment opens, families can join on their own with a church tag. Churches can also cover kids. Add {money(first.cents)} a month for up to {first.kids} kids or {money(repeat.cents)} for up to {repeat.kids}. Each additional group of {repeat.kids} or fewer costs {money(repeat.cents)} a month.</p>
      <label>How many kids will the church pay for?
        <input type="number" min="0" step="1" value={count} onChange={event => setCount(event.target.value)} />
      </label>
      <output aria-live="polite">{valid ? "Church total per month including the base plan is " + money(church.cents + extra) + "." : "Enter a whole number of kids."}</output>
      <h3>E-reader</h3>
      <p>Each e-reader purchase includes the books you buy and free club access. Paid members can use the e-reader. A one-year commitment includes all books. Register up to 3 devices per account. Keep your login in your household.</p>
    </>
  );
}

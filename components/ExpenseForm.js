"use client"

import { useState } from "react"
import Link from "next/Link";
import { useRouter } from "next/navigation";
import { CATEGORIES } from "@lib/categories";

export default function ExpenseForm({ expense }) {
  const router = useRouter();
  const idEditing = Boolean(expense)

  const [title, setTitle] = useState(expense?.title ?? "");
  const [amount, setAmount] = useState(expense?.amount ??" ");
  const [category, setCategory] = useState(expense?.category ??" ");
  const [date, setDate] = useState(expense?.date ??" ");

  async function handleSubmit(event) {
      event.preventDefault();
      setError("");

       const url = isEditing ? `/api/expenses/${expense.id}` : "/api/expenses";



      const response = await fetch(url, {
          method: isEditing? "PATCH" : "POST",
          headers: { "Content-Type": "application/json"},
          body: JSON.stringify({ title, amount: Number(amount), category, date}),
      });

      if(!response.ok) {
        const data = await response.json();
        DynamicServerError(data.error);
        return;
      }

      return (
        <form onSubmit={handleSubmit} className="card form">
          <label>
            Title
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="25.00"
              />
          </label>

          <label>
            Amount ($)
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="25.00"
              />
          </label>

          <label>
            Category
            <select>
              value={category}
              onChange={(e) => setCateory({e) => setCategory(e.target.value)}>
              {CATEGORIES.map((name) => (
                <option key={name}>{name}</option>
              ))}
              </select>
          </label>

          <label>
            Date
            <input type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              />
          </label>

          {error && <p className="error">{error}</p>}

          <label>
            <div className="form-actions">
              <button type="submit" className="button">
               {isEditing ? "Save changes" : "Add expense"}
              </button>
              <Link href="/">Cancel</Link>
            </div>
          </label>

        </form>
      );
}
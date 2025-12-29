import React, { useState } from "react";

const TableData = () => {

   const initialData = [
    { date: "2022-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-02", views: 150, article: "Article 2" },
    { date: "2023-09-02", views: 120, article: "Article 3" },
    { date: "2020-09-03", views: 200, article: "Article 4" }
]

 const [data, setData] = useState(initialData);

const handleSortDate = () => {
    const sorted = [...data].sort((a, b) => {
      // Sort by date descending first
      if (a.date < b.date) return 1;
      if (a.date > b.date) return -1;
      // If dates are same, sort by views descending
      return b.views - a.views;
    });
    setData(sorted);
};

const handleSortView = () => {
    const sorted = [...data].sort((a, b) => {
      // Sort by views descending first
      if (b.views !== a.views) return b.views - a.views;
      // If views are same, sort by date descending
      if (a.date < b.date) return 1;
      if (a.date > b.date) return -1;
      return 0;
    });
    setData(sorted);
};

return (
    <>
    <h1>Date and View Table</h1>
    <button onClick={handleSortDate}>Sort by Date</button>
    <button onClick={handleSortView}>Sort by Views</button>
    <table cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.date}</td>
              <td>{item.views}</td>
              <td>{item.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
)

}

export default TableData;
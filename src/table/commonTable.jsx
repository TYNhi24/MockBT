// export default function CommonTable({ columns, data }) {
//   return (
//     <table
//       border="1"
//       cellPadding="8"
//       cellSpacing="0"
//       style={{ borderCollapse: "collapse", width: "100%" }}
//     >
//       <thead>
//         <tr>
//           {columns.map((col) => (
//             <th key={col.key}>{col.title}</th>
//           ))}
//         </tr>
//       </thead>
//       <tbody>
//         {data.map((row) => (
//           <tr key={row.id}>
//             {columns.map((col) => (
//               <td key={col.key}>{row[col.key]}</td>
//             ))}
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }
// table/commonTable.jsx
export default function CommonTable({ columns, data }) {
  return (
    <table
      border="1"
      cellPadding="8"
      cellSpacing="0"
      style={{ borderCollapse: "collapse", width: "100%" }}
    >
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.key}>{col.title}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            {columns.map((col) => (
              <td key={col.key}>
                {col.render ? col.render(row[col.key], row) : row[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

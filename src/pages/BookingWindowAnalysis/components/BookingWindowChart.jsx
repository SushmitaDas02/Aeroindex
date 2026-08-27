import { useState } from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function BookingWindowChart({ data }) {
  const [view, setView] = useState("chart");

  const baseline = data[data.length - 1]?.fare || 0;

  return (
    <div className="chart-container">

      {/* HEADER */}
      <div className="chart-top">

        <div className="chart-header">
          <h2>
            Effective consumer fare by advance-purchase window
          </h2>

          <p>
            Median normalized fare (all inclusive)
          </p>
        </div>

        {/* CHART / TABLE TOGGLE */}
        <div className="view-toggle">

          <button
            className={view === "chart" ? "active" : ""}
            onClick={() => setView("chart")}
          >
            Chart
          </button>

          <button
            className={view === "table" ? "active" : ""}
            onClick={() => setView("table")}
          >
            Table
          </button>

        </div>

      </div>


      {/* ================= CHART VIEW ================= */}

      {view === "chart" && (

        <>
          <div className="chart-legend">

            <div>
              <span className="legend-line current-line"></span>
              Current (Median Fare)
            </div>

            <div>
              <span className="legend-line baseline-line"></span>
              T+45 Baseline (100%)
            </div>

          </div>


          <div className="chart">

            <ResponsiveContainer
              width="100%"
              height={330}
            >

              <LineChart
                data={data}
                margin={{
                  top: 15,
                  right: 10,
                  left: 0,
                  bottom: 5,
                }}
              >

                <CartesianGrid
                  stroke="#26344d"
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{
                    fill: "#94a3b8",
                    fontSize: 11,
                  }}
                />

                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{
                    fill: "#94a3b8",
                    fontSize: 10,
                  }}
                  tickFormatter={(value) =>
                    `₹${Math.round(value / 1000)}k`
                  }
                />

                <Tooltip
                  contentStyle={{
                    background: "#111d33",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    color: "#ffffff",
                  }}
                  formatter={(value) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    "Fare",
                  ]}
                />


                {/* BASELINE */}

                <Line
                  type="monotone"
                  dataKey={() => baseline}
                  stroke="#38bdf8"
                  strokeWidth={1.5}
                  strokeDasharray="6 5"
                  dot={false}
                  activeDot={false}
                />


                {/* CURRENT FARE */}

                <Line
                  type="monotone"
                  dataKey="fare"
                  stroke="#8b5cf6"
                  strokeWidth={2.5}
                  dot={{
                    r: 4,
                    fill: "#8b5cf6",
                    stroke: "#8b5cf6",
                  }}
                  activeDot={{
                    r: 6,
                  }}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>


          {/* DATA LABELS */}

          <div className="chart-data-labels">

            {data.map((item) => (

              <div
                className="chart-data-point"
                key={item.label}
              >

                <strong>
                  ₹{item.fare.toLocaleString("en-IN")}
                </strong>

              </div>

            ))}

          </div>
        </>

      )}


      {/* ================= TABLE VIEW ================= */}

      {view === "table" && (

        <div className="booking-table-wrapper">

          <table className="booking-table">

            <thead>
              <tr>
                <th>Booking Window</th>
                <th>Fare</th>
                <th>vs T+45</th>
              </tr>
            </thead>

            <tbody>

              {data.map((item) => {

                const premium =
                  ((item.fare - baseline) / baseline) * 100;

                return (

                  <tr key={item.label}>

                    <td>{item.label}</td>

                    <td>
                      ₹{item.fare.toLocaleString("en-IN")}
                    </td>

                    <td>
                      {premium > 0 ? "+" : ""}
                      {premium.toFixed(1)}%
                    </td>

                  </tr>

                );
              })}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default BookingWindowChart;
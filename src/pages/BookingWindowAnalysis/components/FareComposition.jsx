import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

function FareComposition({ data }) {

  const total =
    Number(data?.totalConsumerFare) ||
    Number(data?.baseFare || 0) +
    Number(data?.taxes || 0) +
    Number(data?.airportFee || 0) +
    Number(data?.convenienceFee || 0);

  const chartData = [
    {
      name: "Base Fare",
      value: Number(data?.baseFare || 0),
      color: "#8b5cf6",
    },
    {
      name: "Taxes & Fees",
      value: Number(data?.taxes || 0),
      color: "#3b82f6",
    },
    {
      name: "Airport/User Fee",
      value: Number(data?.airportFee || 0),
      color: "#38bdf8",
    },
    {
      name: "Convenience Fee",
      value: Number(data?.convenienceFee || 0),
      color: "#fbbf24",
    },
  ];

  return (
    <div className="fare-card">

      <div className="card-label">
        FARE COMPOSITION (T+1)
      </div>

      <h2>
        Consumer Fare Breakdown
      </h2>


      <div className="fare-composition-layout">

        {/* ================= DONUT ================= */}

        <div className="fare-donut">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <PieChart>

              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={88}
                paddingAngle={2}
                stroke="none"
              >

                {chartData.map((entry) => (

                  <Cell
                    key={entry.name}
                    fill={entry.color}
                  />

                ))}

              </Pie>


              <text
                x="50%"
                y="47%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="donut-total-value"
              >
                ₹{total.toLocaleString("en-IN")}
              </text>

              <text
                x="50%"
                y="58%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="donut-total-label"
              >
                Total Fare
              </text>


              <Tooltip
                formatter={(value) =>
                  `₹${Number(value).toLocaleString("en-IN")}`
                }
              />

            </PieChart>

          </ResponsiveContainer>

        </div>


        {/* ================= LEGEND ================= */}

        <div className="fare-breakdown">

          {chartData.map((item) => {

            const percentage =
              total > 0
                ? (item.value / total) * 100
                : 0;

            return (

              <div
                className="fare-breakdown-item"
                key={item.name}
              >

                <div className="fare-item-info">

                  <span
                    className="fare-color-dot"
                    style={{
                      backgroundColor: item.color,
                    }}
                  />

                  <span className="fare-item-name">
                    {item.name}
                  </span>

                </div>


                <div className="fare-item-numbers">

                  <strong>
                    ₹{item.value.toLocaleString("en-IN")}
                  </strong>

                  <span>
                    {percentage.toFixed(1)}%
                  </span>

                </div>

              </div>

            );
          })}

        </div>

      </div>


      <p className="fare-footer">
        All values are medians (INR)
      </p>

    </div>
  );
}

export default FareComposition;
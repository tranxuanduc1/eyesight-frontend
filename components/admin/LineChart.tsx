'use client';

interface LineChartProps {
    labels: string[];
    data: number[];
    color?: string;
}

export default function LineChart({ labels, data, color = '#f43f5e' }: LineChartProps) {
    if (!data.length) {
        return (
            <div className="flex items-center justify-center h-40 text-slate-400 text-sm">No data</div>
        );
    }

    const width = 540;
    const height = 200;
    const padLeft = 36;
    const padRight = 16;
    const padTop = 16;
    const padBottom = 44;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    const maxVal = Math.max(...data, 1);
    const n = data.length;

    const xOf = (i: number) => padLeft + (n > 1 ? (i / (n - 1)) * chartW : chartW / 2);
    const yOf = (v: number) => padTop + chartH - (v / maxVal) * chartH;

    const points = data.map((v, i) => `${xOf(i)},${yOf(v)}`).join(' ');

    // Show at most 8 x-axis labels
    const labelStep = Math.ceil(n / 8);

    const yTicks = 4;

    return (
        <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full"
            style={{ height }}
            role="img"
            aria-label="Line chart"
        >
            {/* Y-axis grid lines and labels */}
            {Array.from({ length: yTicks + 1 }, (_, i) => {
                const val = Math.round((maxVal * i) / yTicks);
                const y = yOf(val);
                return (
                    <g key={i}>
                        <line
                            x1={padLeft}
                            y1={y}
                            x2={padLeft + chartW}
                            y2={y}
                            stroke="#e2e8f0"
                            strokeWidth="1"
                        />
                        <text
                            x={padLeft - 6}
                            y={y + 4}
                            textAnchor="end"
                            fontSize="10"
                            fill="#94a3b8"
                        >
                            {val}
                        </text>
                    </g>
                );
            })}

            {/* X-axis baseline */}
            <line
                x1={padLeft}
                y1={padTop + chartH}
                x2={padLeft + chartW}
                y2={padTop + chartH}
                stroke="#cbd5e1"
                strokeWidth="1"
            />

            {/* X-axis labels */}
            {labels.map((label, i) => {
                if (i % labelStep !== 0 && i !== n - 1) return null;
                const x = xOf(i);
                const y = padTop + chartH + 14;
                return (
                    <text
                        key={i}
                        x={x}
                        y={y}
                        textAnchor="end"
                        fontSize="9"
                        fill="#94a3b8"
                        transform={`rotate(-35, ${x}, ${y})`}
                    >
                        {label}
                    </text>
                );
            })}

            {/* Area fill */}
            <polygon
                points={`${xOf(0)},${padTop + chartH} ${points} ${xOf(n - 1)},${padTop + chartH}`}
                fill={color}
                fillOpacity="0.08"
            />

            {/* Line */}
            <polyline
                points={points}
                fill="none"
                stroke={color}
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
            />

            {/* Data point circles with tooltips */}
            {data.map((v, i) => (
                <circle key={i} cx={xOf(i)} cy={yOf(v)} r="3" fill={color} fillOpacity="0.9">
                    <title>{`${labels[i]}: ${v}`}</title>
                </circle>
            ))}
        </svg>
    );
}

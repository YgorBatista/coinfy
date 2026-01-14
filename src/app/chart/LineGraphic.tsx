'use client';

import { GitCommitVertical } from 'lucide-react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';

import { Card, CardContent } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { useGraphicData } from '@/app/hook/GraphicData';

export const description = 'A line chart with custom dots';

type Props = {
    moedaFrom?: string;
    moedaTo?: string;
};

export function LineGraphic({ moedaFrom = 'BRL', moedaTo = 'USD' }: Props) {
    const { data, loading } = useGraphicData(moedaFrom, moedaTo);

    const chartData =
        data && data.length
            ? data.map(d => ({ date: d.date, rate: d.value }))
            : [
                  { date: 'seg', rate: 0 },
                  { date: 'ter', rate: 0 },
                  { date: 'qua', rate: 0 },
                  { date: 'qui', rate: 0 },
                  { date: 'sex', rate: 0 }
              ];

    // compute Y axis domain based on data to avoid flat line effect
    const rates = chartData.map(d => Number(d.rate));
    const numericRates = rates.filter(r => !isNaN(r));
    let yMin = Math.min(...numericRates);
    let yMax = Math.max(...numericRates);

    if (numericRates.length === 0) {
        yMin = 0;
        yMax = 1;
    }

    if (yMin === yMax) {
        // small range around the single value to show curve
        const v = yMin || 1;
        yMin = v - Math.abs(v * 0.01) - 0.5;
        yMax = v + Math.abs(v * 0.01) + 0.5;
    } else {
        const padding = (yMax - yMin) * 0.1; // 10% padding
        yMin = yMin - padding;
        yMax = yMax + padding;
    }

    const chartConfig = {
        rate: {
            label: `${moedaFrom}/${moedaTo}`,
            color: '#ddd'
        }
    } satisfies ChartConfig;

    return (
        <Card className="flex flex-col border-none   ">
            <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                    <ChartContainer className="min-h-full   rounded-2xl " config={chartConfig}>
                        <LineChart accessibilityLayer data={chartData} className="mt-4 -ml-6">
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="date"
                                tickLine={true}
                                axisLine={true}
                                tickMargin={10}
                                tickFormatter={value => {
                                    if (typeof value !== 'string') return String(value);
                                    // expected format YYYY-MM-DD -> DD/MM
                                    const parts = value.split('-');
                                    if (parts.length === 3) return `${parts[2]}/${parts[1]}`;
                                    return value;
                                }}
                            />
                            <YAxis dataKey="rate" domain={[yMin, yMax]} tickCount={5} tickLine={true} axisLine={true} tickMargin={10} tickFormatter={(value: number) => value.toFixed(2)} />
                            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                            <Line
                                dataKey="rate"
                                type="monotone"
                                stroke="#EAB308"
                                strokeWidth={3}
                                dot={({ cx, cy, payload }) => {
                                    const r = 24;
                                    return <GitCommitVertical key={payload.date} x={cx - r / 2} y={cy - r / 2} width={r} height={r} fill="#aaaaaa" stroke="#ffffff" />;
                                }}
                            />
                        </LineChart>
                    </ChartContainer>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}

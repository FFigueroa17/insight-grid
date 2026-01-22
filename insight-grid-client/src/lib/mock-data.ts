export interface Suggestion {
  id: string;
  title: string;
  chart_type:
    | 'bar'
    | 'line'
    | 'pie'
    | 'scatter'
    | 'area'
    | 'radar'
    | 'radialbar';
  parameters: {
    x_axis: string;
    y_axis: string;
  };
  insight: string;
}

export const mockSuggestions: Suggestion[] = [
  {
    id: '1',
    title: 'Monthly Revenue Trend',
    chart_type: 'line',
    parameters: { x_axis: 'month', y_axis: 'revenue' },
    insight:
      'Revenue has increased by 23% over the last 6 months, with December seeing the highest gains. Most notable growth appears in Q4, hinting at successful late-year campaigns and possibly reflecting seasonal trends or recent marketing efforts driving conversions. Continuing this momentum could yield further gains in upcoming quarters.',
  },
  {
    id: '2',
    title: 'Sales by Category',
    chart_type: 'bar',
    parameters: { x_axis: 'category', y_axis: 'sales' },
    insight:
      'Electronics leads in sales, making up 35% of the total, while Apparel holds steady at 28%. Other categories trail behind, highlighting key areas for targeted growth and promotional activity. Diversifying marketing for underperforming categories could help balance overall sales distribution.',
  },
  {
    id: '3',
    title: 'Customer Distribution',
    chart_type: 'pie',
    parameters: { x_axis: 'region', y_axis: 'customers' },
    insight:
      'North America accounts for 42% of your customer base, establishing it as a dominant region. The APAC market has shown recent growth, indicating potential for further expansion if investments in outreach and support are increased. EMEA and LATAM remain stable, but may benefit from specialized campaigns.',
  },
  {
    id: '4',
    title: 'Price vs. Units Sold',
    chart_type: 'scatter',
    parameters: { x_axis: 'price', y_axis: 'units_sold' },
    insight:
      'There is a strong inverse relationship between price and units sold: products below $50 sell about three times more units than higher-priced items. This suggests that maintaining competitive pricing and offering occasional discounts could significantly increase overall sales volume and attract price-sensitive customers.',
  },
  {
    id: '5',
    title: 'Weekly Traffic Overview',
    chart_type: 'area',
    parameters: { x_axis: 'week', y_axis: 'visitors' },
    insight:
      'Traffic consistently spikes on Tuesdays and Wednesdays, indicating these mid-week days are when your audience is most active. Consider scheduling major promotions, product launches, or content releases on these days to capitalize on increased visitor attention, enhancing engagement and reach.',
  },
];

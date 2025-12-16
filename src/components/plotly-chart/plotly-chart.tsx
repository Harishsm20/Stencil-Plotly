import { Component, h, State } from '@stencil/core';
import Plotly from 'plotly.js-dist-min';
import type { Data, Layout } from 'plotly.js';
import { fetchLargePlotData } from '../../service/plotly-data.service';

@Component({
  tag: 'plotly-chart',
  styleUrl: 'plotly-chart.scss',
  shadow: false,
})
export class PlotlyChart {
  private chartEl!: HTMLDivElement;

  @State() loading = true;

  async componentDidLoad() {
    const { x, y } = await fetchLargePlotData();
    this.renderChart(x, y);
    this.loading = false;
  }

  private renderChart(x: number[], y: number[]) {
    const data: Data[] = [
      {
        x,
        y,
        type: 'scattergl',
        mode: 'lines',
      },
    ];

    const layout: Partial<Layout> = {
      title: { text: '1,000,000 Points (Stencil + Plotly)' },
      margin: { t: 40 },
      xaxis : {title: {text: 'x-axis'}},
      yaxis : {title: {text: 'y-axis'}}
    };

    Plotly.newPlot(this.chartEl, data, layout, {
      responsive: true,
    });
  }

  render() {
    return (
      <div class="plotly-wrapper">
        {this.loading && <p>Loading large dataset...</p>}
        <div
          class="plotly-container"
          ref={el => (this.chartEl = el as HTMLDivElement)}
        ></div>
      </div>
    );
  }
}

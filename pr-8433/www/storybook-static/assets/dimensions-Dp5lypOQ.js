import{u as n,j as e}from"./index-DfRRLJ0u.js";import{M as o,C as h}from"./blocks-DpcNqc2W.js";import{C as d,W as s}from"./dimensions.stories-DmJvHDQJ.js";import"./iframe-DGK7ftz0.js";import"./preload-helper-Dp1pzeXC.js";import"./index-EgHmP0q7.js";import"./index-DYMfj0qp.js";import"./index-BNAwBu-h.js";import"./ChartSizeDimensions-CzX5exxT.js";import"./zIndexSlice-Dz-dPokz.js";import"./resolveDefaultProps-akUUVTvU.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-U3D2IsDH.js";import"./ComposedChart-CFxz_cij.js";import"./RechartsWrapper-1Ukjj6JU.js";import"./axisSelectors-CV1muoOR.js";import"./polarAxisSelectors-C0m5MCF0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3eHVvZ2.js";import"./index-C08Q30EB.js";import"./renderedTicksSlice-DPxUqE76.js";import"./index-P1d4iAqI.js";import"./fillDefinitions-DRPWsASc.js";import"./CartesianChart-ChAtQvw0.js";import"./chartDataContext-DgMb0i64.js";import"./CategoricalChart-3YRg5HVM.js";import"./Page-Cj8EiXz7.js";import"./Line-DyQM1lt-.js";import"./getRadiusAndStrokeWidthFromDot-Bq4G9SOq.js";import"./Layer-DHy9Vh_A.js";import"./Curve-DbXw_t77.js";import"./types-CrvBZoi4.js";import"./step-uvsIV_DB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CsMiRqeQ.js";import"./dataEntryStyles-lEAS4YlU.js";import"./Label-DFnkEgTG.js";import"./Text-1Cmp6WqQ.js";import"./ZIndexLayer-ChM1w7wV.js";import"./ActivePoints-BHpdG5ep.js";import"./Dot-f0WKIG3t.js";import"./activeStyles-DwwCuQt3.js";import"./useAnimationId-anWuNFrB.js";import"./Symbols-DDPDyP9r.js";import"./symbol-DUcwY-Cz.js";import"./ErrorBarContext-DCsxjvAN.js";import"./SetGraphicalItem-a3pbySYW.js";import"./ActiveShapeUtils-B8_13Bcq.js";import"./useEffectiveDataKey-D7uJ8kcO.js";import"./XAxis-CmRF6NLt.js";import"./CartesianAxis-Bf7Npq0d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-lzmryVHz.js";import"./Legend-D3F03W60.js";import"./getUniqPayload-BVhenc7R.js";import"./uniqBy-D2VTcnON.js";import"./iteratee-BR2GuT-t.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
`,e.jsxs(i.h1,{id:"usechartwidth-usechartheight",children:[e.jsx(i.code,{children:"useChartWidth"}),", ",e.jsx(i.code,{children:"useChartHeight"})]}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"useChartWidth"})," hook returns the width of the chart in pixels. ",e.jsx(i.code,{children:"useChartHeight"})," returns the height of the chart in pixels."]}),`
`,e.jsxs(i.p,{children:["If you are using chart with hardcoded ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` props, then the width returned will be the same
as the `,e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"})," prop on the main chart element."]}),`
`,e.jsxs(i.p,{children:["If you are using a chart with a ",e.jsx(i.code,{children:"ResponsiveContainer"}),`, the width and height will be the size of the chart
as the ResponsiveContainer has decided it would be.`]}),`
`,e.jsxs(i.p,{children:["If the chart has any axes or legend, the ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` will be the size of the chart
including the axes and legend.`]}),`
`,e.jsx(i.p,{children:`The dimensions do not scale, meaning as user zoom in and out, the width/height number will not change
as the chart gets visually larger or smaller.`}),`
`,e.jsx(h,{of:s,layout:"padded"}),`
`,e.jsx(i.h2,{id:"parent-component",children:"Parent Component"}),`
`,e.jsx(i.p,{children:"The hooks can be used within any chart:"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<AreaChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<BarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ComposedChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<FunnelChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<LineChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<PieChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadialBarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Sankey/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ScatterChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<SunburstChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Treemap/>"})}),`
`]})]})}function xe(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{xe as default};

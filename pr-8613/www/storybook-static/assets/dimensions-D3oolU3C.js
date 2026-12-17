import{u as n,j as e}from"./index-Blnxn4mQ.js";import{M as o,C as h}from"./blocks-QNZN8oz-.js";import{C as d,W as s}from"./dimensions.stories-BlyoCj49.js";import"./iframe-907sNDU3.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BlWQy6yo.js";import"./index-CZU1cPyU.js";import"./index-Cjw6Hrwz.js";import"./ChartSizeDimensions-Cv9qd-aY.js";import"./zIndexSlice-DTE8LQG9.js";import"./resolveDefaultProps-DQb9KGf3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-sp_fJ8Ch.js";import"./ComposedChart-BnyIQx48.js";import"./RechartsWrapper-aictW2A6.js";import"./axisSelectors-4tlX4jnB.js";import"./polarAxisSelectors-D3I2qHH8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DriHLeXy.js";import"./renderedTicksSlice-lkVVqiio.js";import"./index-V8yZtY5H.js";import"./fillDefinitions-DAC8CP0o.js";import"./CartesianChart-D5he_Zwi.js";import"./chartDataContext-CmnNcfq0.js";import"./CategoricalChart-DYhRUe23.js";import"./Page-Cj8EiXz7.js";import"./Line-CbmvxsIF.js";import"./getMaxDotSize-C-dUja52.js";import"./dataEntryStyles-BKPioIpT.js";import"./Label-9CNaZkAj.js";import"./Text-CnNhVp3y.js";import"./ZIndexLayer-CZq6WDEc.js";import"./Layer-DfzB-Kw2.js";import"./Curve-Dt4WU97W.js";import"./types-DsI446lN.js";import"./step-dp0Z0TS0.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DFAIO_wb.js";import"./ActivePoints-UR00BXgB.js";import"./Dot-5HkX5HKI.js";import"./Symbols-C7BzPTwE.js";import"./symbol-CulpO1Q5.js";import"./activeStyles-2pGNI3-Q.js";import"./ErrorBarContext-BTw0jOXC.js";import"./SetGraphicalItem-CLALsfBx.js";import"./ActiveShapeUtils-C1IId3bt.js";import"./useEffectiveDataKey-Df9Y4xW6.js";import"./XAxis-CTiE_ZSR.js";import"./CartesianAxis-BivoNhED.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-Btq3stgF.js";import"./Legend-DojgxCke.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function ae(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{ae as default};

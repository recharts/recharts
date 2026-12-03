import{u as n,j as e}from"./index-CMj0FEzm.js";import{M as o,C as h}from"./blocks-CVCI9Glj.js";import{C as d,W as s}from"./dimensions.stories-Cb6F1wLV.js";import"./iframe-D86DSFa0.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Cvkfmaj_.js";import"./index-DIWn_zOG.js";import"./index-8xcJURoH.js";import"./ChartSizeDimensions-BcTfR55f.js";import"./zIndexSlice-Bi_5Q9V4.js";import"./resolveDefaultProps-CeazGsh6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSOC9e6R.js";import"./ComposedChart-Ut9SJpHj.js";import"./RechartsWrapper-Cym01yBA.js";import"./axisSelectors-p2xcA1Ga.js";import"./polarAxisSelectors-B0TdnTKd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqXZpYe_.js";import"./index-BU_JA29Z.js";import"./renderedTicksSlice-BMXnVD3x.js";import"./index-DygdOtDc.js";import"./fillDefinitions-Cv9mLmmd.js";import"./CartesianChart-BONtJ_9u.js";import"./chartDataContext-McfY2F44.js";import"./CategoricalChart-CdRw7ryJ.js";import"./Page-Cj8EiXz7.js";import"./Line--dhfCJyy.js";import"./getRadiusAndStrokeWidthFromDot-ae-ryD4B.js";import"./Layer-1kaqjogI.js";import"./Curve-CWm0ti_N.js";import"./types-Cvqn9sqO.js";import"./step-DveGloxS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BJs0MSyl.js";import"./dataEntryStyles-5fsHpaam.js";import"./Label-BSAxfA9Z.js";import"./Text--hbsldAf.js";import"./ZIndexLayer-uV1gIwWi.js";import"./ActivePoints-JBp0raei.js";import"./Dot-CZLkqmxg.js";import"./activeStyles-DkktW1N4.js";import"./useAnimationId-D8bnUZjX.js";import"./Symbols-DhdlMx6q.js";import"./symbol-DdHtaZ-6.js";import"./ErrorBarContext-BhaxZaW1.js";import"./SetGraphicalItem-BV4-mU7R.js";import"./ActiveShapeUtils-CbGGPxJ2.js";import"./useEffectiveDataKey-B1NcpVMt.js";import"./XAxis-9kwfybrU.js";import"./CartesianAxis-DQFRjeme.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-Ba73BEnW.js";import"./Legend-FfcBs6hR.js";import"./getUniqPayload-D-PJHqYW.js";import"./uniqBy-iKdWClSP.js";import"./iteratee-DoeQcoGi.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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

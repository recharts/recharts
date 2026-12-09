import{u as n,j as e}from"./index-Dnb08BWX.js";import{M as o,C as h}from"./blocks-D7Z43fXu.js";import{C as d,W as s}from"./dimensions.stories-PpL7Iuuu.js";import"./iframe-C39XAXSE.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DkdV1SA8.js";import"./index-E67Nn2U5.js";import"./index-DkzdllN7.js";import"./ChartSizeDimensions-DdaAMXlq.js";import"./zIndexSlice-KZTZgzUz.js";import"./resolveDefaultProps-D_OHKrjC.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-B7gXil2i.js";import"./ComposedChart-D_t0e0e1.js";import"./RechartsWrapper-B9qS9PVQ.js";import"./axisSelectors-BP2sgXgi.js";import"./polarAxisSelectors-BVry1cFe.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C8p-dO9Y.js";import"./renderedTicksSlice-Bals52Nd.js";import"./index-W9EzK7UD.js";import"./fillDefinitions-TbCoCAeC.js";import"./CartesianChart-CPymeKzW.js";import"./chartDataContext-DTofVs67.js";import"./CategoricalChart-DYB4t47V.js";import"./Page-Cj8EiXz7.js";import"./Line-9fcfIMbt.js";import"./getRadiusAndStrokeWidthFromDot-Cm4aaoUY.js";import"./Layer-CnL6sJpH.js";import"./Curve-BQO4SVRh.js";import"./types-D0t4ShoG.js";import"./step-G2tIeq8g.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DU3K70Kk.js";import"./dataEntryStyles-C31z5gfd.js";import"./Label-DEoliWcL.js";import"./Text-DIiegtv2.js";import"./ZIndexLayer-DbFSY22B.js";import"./ActivePoints-DozOiIqQ.js";import"./Dot-bRJfAdYb.js";import"./activeStyles-CBZf9DuR.js";import"./Symbols-Bw7TzcLW.js";import"./symbol-Bdcw3aZv.js";import"./ErrorBarContext-C6kH1z1i.js";import"./SetGraphicalItem-DsixadOi.js";import"./ActiveShapeUtils-Dh55jj7y.js";import"./useEffectiveDataKey-mgen9lvF.js";import"./XAxis-DDh-SPN7.js";import"./CartesianAxis-BNWFL4KL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./YAxis-BmfClZ49.js";import"./Legend-DUngly6z.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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

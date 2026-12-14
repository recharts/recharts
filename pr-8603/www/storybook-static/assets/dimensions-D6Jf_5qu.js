import{u as n,j as e}from"./index-tMRM7cdA.js";import{M as o,C as h}from"./blocks-DAjkA72Q.js";import{C as d,W as s}from"./dimensions.stories-CdziBvf9.js";import"./iframe-DffnPN3Y.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BCm3qEyW.js";import"./index-BiZDg734.js";import"./index-DVyYvEbO.js";import"./ChartSizeDimensions-Cz_hCAYi.js";import"./zIndexSlice-CTQkZ4x2.js";import"./resolveDefaultProps-DdfH7rS-.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CZeOgQH8.js";import"./ComposedChart-cR0gi9jf.js";import"./RechartsWrapper-CRmi6z0E.js";import"./axisSelectors-DIwkjS3z.js";import"./polarAxisSelectors-BzMdEak7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-EOlUdbTj.js";import"./renderedTicksSlice-62UAK5Aj.js";import"./index-B-X_Xmgq.js";import"./fillDefinitions-CwIxYpIg.js";import"./CartesianChart-C8SZSQlc.js";import"./chartDataContext-ByoFagNN.js";import"./CategoricalChart-D3gIGPw5.js";import"./Page-Cj8EiXz7.js";import"./Line-CJitxU0a.js";import"./getRadiusAndStrokeWidthFromDot-BBxGKqX_.js";import"./Layer-BRoSoKk9.js";import"./Curve-CSo0a3cp.js";import"./types-DzOVUO01.js";import"./step-ppff7pcR.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BxQV5ics.js";import"./dataEntryStyles-BU0pUtjF.js";import"./Label-BzxYTUUg.js";import"./Text-Bk10xAvL.js";import"./ZIndexLayer-Bzdo0YUk.js";import"./ActivePoints-D7578Yo6.js";import"./Dot-CX9F2hrN.js";import"./activeStyles-COT7ew1Y.js";import"./Symbols-BiSPIcZw.js";import"./symbol-7kuHq0TL.js";import"./ErrorBarContext-BCO1Yl4v.js";import"./SetGraphicalItem-CC0g6F2E.js";import"./ActiveShapeUtils-B_mOi1mX.js";import"./useEffectiveDataKey-DdZqu43M.js";import"./XAxis-DgsY0-yi.js";import"./CartesianAxis-BKY-RN-p.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-Chb7mDZK.js";import"./Legend-BxOv1HFm.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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

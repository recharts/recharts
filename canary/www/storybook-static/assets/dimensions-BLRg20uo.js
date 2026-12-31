import{u as n,j as e}from"./index-V9AjGFNX.js";import{M as o,C as h}from"./blocks-nB6i2e4J.js";import{C as d,W as s}from"./dimensions.stories-mjZd9h5Z.js";import"./iframe-DTfEeFto.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CUNUsLQT.js";import"./index-gcdgHaA2.js";import"./index-Be0hkgwO.js";import"./ChartSizeDimensions-CXw-1EbH.js";import"./zIndexSlice-Cg58obLu.js";import"./resolveDefaultProps-DQy8XUn1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CT0s6WDP.js";import"./ComposedChart-C7mYLKOG.js";import"./RechartsWrapper-DYxjjx4V.js";import"./axisSelectors-9xBTEbUf.js";import"./viewport-O-ppI94m.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BgS77ON4.js";import"./renderedTicksSlice-DWNqa6FP.js";import"./index-BGMOGEBk.js";import"./fillDefinitions-DMeigv86.js";import"./CartesianChart-CRda_dbL.js";import"./chartDataContext-CNX-5YIi.js";import"./CategoricalChart-nQRLx7mo.js";import"./Page-Cj8EiXz7.js";import"./Line-BYqhErMM.js";import"./once-Cymp7K-m.js";import"./Layer-Bqy9erto.js";import"./Curve-BBnenkL0.js";import"./types-BlJhfur3.js";import"./step-Cppt8peE.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CbmQW6bh.js";import"./useAnimationId-fW3QnV2t.js";import"./dataEntryStyles-DGL1kSzA.js";import"./Label-BE9uO_KR.js";import"./Text-BbWp-Dz1.js";import"./ZIndexLayer-DxZJWm-z.js";import"./ActivePoints-CSYsQAt0.js";import"./Dot-B8R0u8bv.js";import"./Symbols-JPxVz4xq.js";import"./symbol-BerARNV5.js";import"./activeStyles-BpODipD5.js";import"./ErrorBarContext-D-YfKugZ.js";import"./SetGraphicalItem-Nd5hWh7W.js";import"./useIsDotOffScreen-DBzrcjho.js";import"./ActiveShapeUtils-lWO2HS4V.js";import"./useEffectiveDataKey-CPvKL9u8.js";import"./XAxis-Cgg5d0C5.js";import"./CartesianAxis-BhxLPPuz.js";import"./tags-1ets24TJ.js";import"./getTicks-TNNrF0sa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-C2Nmyrdm.js";import"./Legend-L6ifoWod.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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

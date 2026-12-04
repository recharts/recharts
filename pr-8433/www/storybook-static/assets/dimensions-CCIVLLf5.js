import{u as n,j as e}from"./index-F0LGKSdU.js";import{M as o,C as h}from"./blocks-BsoWKL3p.js";import{C as d,W as s}from"./dimensions.stories-C1gWDaEz.js";import"./iframe-_vWdhhdZ.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D92F-wkQ.js";import"./index-Cs4a8RzT.js";import"./index-C3tR4S-D.js";import"./ChartSizeDimensions-5w24wwoC.js";import"./zIndexSlice-vISoB9ZV.js";import"./resolveDefaultProps-DMSFLxT2.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Du94eVF-.js";import"./ComposedChart-2muO0P-P.js";import"./RechartsWrapper-BI0sLHyp.js";import"./axisSelectors-CUI3lld9.js";import"./polarAxisSelectors-drBpGFwH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-UjbocUkm.js";import"./index-FzRPuqlk.js";import"./renderedTicksSlice-CyYueLvO.js";import"./index-D_xtcR2G.js";import"./fillDefinitions-DUYiNao8.js";import"./CartesianChart-CYXfaR9O.js";import"./chartDataContext-CNASIaEl.js";import"./CategoricalChart-B4Za4N1a.js";import"./Page-Cj8EiXz7.js";import"./Line-Bv_tZMn8.js";import"./getRadiusAndStrokeWidthFromDot-DYemPX_N.js";import"./Layer-DETHE3SN.js";import"./Curve-D6RkvBfz.js";import"./types-BCLHk2vN.js";import"./step-AIEaS2vG.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CMfnXQsI.js";import"./dataEntryStyles-BnNcd44N.js";import"./Label-CHa8f8_1.js";import"./Text-DPHt1UX_.js";import"./ZIndexLayer-DhrYxn8U.js";import"./ActivePoints-D3UE0mDT.js";import"./Dot-CmUF4xz3.js";import"./activeStyles-Bmls3-gp.js";import"./useAnimationId-Cy6WiX1q.js";import"./Symbols-B2i8O9BB.js";import"./symbol-C4K4dYwS.js";import"./ErrorBarContext-BI_Aq_zU.js";import"./SetGraphicalItem-BKYY-V5R.js";import"./ActiveShapeUtils-D6YqI1hu.js";import"./useEffectiveDataKey-BGBhUfOg.js";import"./XAxis-Cm66gSiz.js";import"./CartesianAxis-CisFfu4Z.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-CJSP005x.js";import"./Legend-BKKQpP6Y.js";import"./getUniqPayload-DzsWkMvn.js";import"./uniqBy-CCMksIdQ.js";import"./iteratee-B0kBV2mW.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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

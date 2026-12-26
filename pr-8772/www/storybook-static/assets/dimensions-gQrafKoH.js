import{u as n,j as e}from"./index-Bez3wH14.js";import{M as o,C as h}from"./blocks-CQdGgzhg.js";import{C as d,W as s}from"./dimensions.stories-CtEmmTYh.js";import"./iframe-DabUWUn0.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DReIpD8-.js";import"./index-7BpXe_R1.js";import"./index-CYy92Zzi.js";import"./ChartSizeDimensions-C4lgiFeV.js";import"./zIndexSlice-BJf4LB8I.js";import"./resolveDefaultProps-CP-_Zx8e.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-aFg4f_oe.js";import"./ComposedChart-Bk6Fwvof.js";import"./RechartsWrapper-y_6xbEW8.js";import"./axisSelectors-BFlwnFn8.js";import"./polarAxisSelectors-B7GeGqTo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-De5MHpkT.js";import"./renderedTicksSlice-Dr7IC7XW.js";import"./index-DR26ltC9.js";import"./fillDefinitions-CmW6Lr5C.js";import"./CartesianChart-Ao3cbRMz.js";import"./chartDataContext-raOMb37b.js";import"./CategoricalChart-CSqEWlkE.js";import"./Page-Cj8EiXz7.js";import"./Line-BLoR1KhO.js";import"./once-Cymp7K-m.js";import"./Layer-BXURfu4H.js";import"./Curve-CjbCrn3z.js";import"./types-Bmj7yXdv.js";import"./step-Bxtj6puZ.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-GgC2vKxn.js";import"./useAnimationId-mbFBB5hc.js";import"./dataEntryStyles-MY0h5G2e.js";import"./Label-DVg1Hyrs.js";import"./Text-o32KNi8l.js";import"./ZIndexLayer-s3kuAGpR.js";import"./ActivePoints-BGbeKY90.js";import"./Dot-CnC99XVb.js";import"./Symbols-D_v5307h.js";import"./symbol-Dw7WqtMj.js";import"./activeStyles-BqkwkOTq.js";import"./ErrorBarContext-B_l6D27n.js";import"./SetGraphicalItem-BiXE1dYn.js";import"./useIsDotOffScreen-C5g14phD.js";import"./ActiveShapeUtils-D5rPaoQb.js";import"./useEffectiveDataKey-CG_TwFhd.js";import"./XAxis-S3XRKnUk.js";import"./CartesianAxis-BatTWWor.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BPwpNzP5.js";import"./Legend-DUuirPJV.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function me(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{me as default};

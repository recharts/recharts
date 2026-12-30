import{u as n,j as e}from"./index-DoZXQxqQ.js";import{M as o,C as h}from"./blocks-DY1Fygwu.js";import{C as d,W as s}from"./dimensions.stories-YPjcDAHi.js";import"./iframe-DjEsjjeD.js";import"./preload-helper-Dp1pzeXC.js";import"./index-51nmizKt.js";import"./index-CJ4Ofh12.js";import"./index-C2lj20R4.js";import"./ChartSizeDimensions-CU1u8s_4.js";import"./zIndexSlice-BUN22SHM.js";import"./resolveDefaultProps-By7U30fT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DGkSKs_N.js";import"./ComposedChart-RKedjzIF.js";import"./RechartsWrapper-BmoaZIPh.js";import"./axisSelectors-DX_YMat_.js";import"./viewport-D0pbKgUB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CMN38QhF.js";import"./renderedTicksSlice-D8hDfe74.js";import"./index-_eoJPofn.js";import"./fillDefinitions-1_vbh9cH.js";import"./CartesianChart-QXeQMyHb.js";import"./chartDataContext-C8ZKTd_y.js";import"./CategoricalChart-fvQthSBq.js";import"./Page-Cj8EiXz7.js";import"./Line-D6l8Vsa3.js";import"./once-Cymp7K-m.js";import"./Layer-CmKqPBI7.js";import"./Curve-DcCRvgZc.js";import"./types-DkM8krWp.js";import"./step-P2GXuoDd.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-ClUZOoCR.js";import"./useAnimationId-DtKP4ECr.js";import"./dataEntryStyles-TjUZ-xNO.js";import"./Label-CpPUBAdY.js";import"./Text-C7USCPSF.js";import"./ZIndexLayer-DEaP-Hlr.js";import"./ActivePoints-DEAgRwdT.js";import"./Dot-qud5kmFy.js";import"./Symbols-BAgpewd6.js";import"./symbol-CbTAEUJ6.js";import"./activeStyles-BEBYnh03.js";import"./ErrorBarContext-DHqaMNb9.js";import"./SetGraphicalItem-DnX7t-On.js";import"./useIsDotOffScreen-Cvzg9KLS.js";import"./ActiveShapeUtils-C_VGqoip.js";import"./useEffectiveDataKey-V_O3tiSR.js";import"./XAxis-DrBOxCES.js";import"./CartesianAxis-DNSV1HQW.js";import"./tags-1ets24TJ.js";import"./getTicks-BLh4-UMa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DrwgToh-.js";import"./Legend-Dx1ItXHM.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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

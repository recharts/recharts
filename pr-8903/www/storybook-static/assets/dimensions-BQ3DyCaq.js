import{u as n,j as e}from"./index-Cdy7N53x.js";import{M as o,C as h}from"./blocks-BISApnMO.js";import{C as d,W as s}from"./dimensions.stories-DAk5G_mt.js";import"./iframe-CUSbe4ub.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D6pWpHmo.js";import"./index-2Ok4B1y0.js";import"./index-CYodIYeE.js";import"./ChartSizeDimensions-CQ6BNj7_.js";import"./zIndexSlice-CmOK1ko4.js";import"./resolveDefaultProps-CNeuKUJg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Cx3BSvZP.js";import"./ComposedChart-jbsJAa57.js";import"./RechartsWrapper-Baj-kcT7.js";import"./axisSelectors-THeD19Vk.js";import"./viewport-EGRatTMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Uo9hPPmG.js";import"./renderedTicksSlice-D2_HoRCa.js";import"./index-DzguIo3E.js";import"./fillDefinitions-c94fQWpS.js";import"./CartesianChart-DtYXhfla.js";import"./chartDataContext-JTrCRj9k.js";import"./CategoricalChart-BQicrq7H.js";import"./Page-Cj8EiXz7.js";import"./Line-DEwTGCXf.js";import"./once-Cymp7K-m.js";import"./Layer-i2wq7CbD.js";import"./Curve-C-mXbnPL.js";import"./types-Dkq0YXSG.js";import"./step-Dryr6jsZ.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CYFkgqBu.js";import"./useAnimationId-U0Eh2UHC.js";import"./dataEntryStyles-CH2Av9ck.js";import"./Label-BYo66Wkp.js";import"./Text-u32TAiX6.js";import"./ZIndexLayer-CsOstTOs.js";import"./ActivePoints-pA97X0W1.js";import"./Dot-BEIqwK89.js";import"./Symbols-x3wmQgkY.js";import"./symbol-Dfs3s4iK.js";import"./activeStyles-CKBp_SfU.js";import"./ErrorBarContext-CdvvzSTr.js";import"./SetGraphicalItem-D_ehySEa.js";import"./useIsDotOffScreen-BsA6VaCc.js";import"./ActiveShapeUtils-okd4JAEZ.js";import"./useEffectiveDataKey-2rKIU0tz.js";import"./XAxis-DEcKYjCp.js";import"./CartesianAxis-CEj2rZTo.js";import"./tags-1ets24TJ.js";import"./getTicks-B8mudKBU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-0k1mqaAB.js";import"./Legend-wd8_G05S.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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

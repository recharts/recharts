import{R as e}from"./iframe-Csn-K9_6.js";import{R as i}from"./zIndexSlice-DJvDNEjw.js";import{C as n}from"./ComposedChart-C6vewwcV.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-CFYh2wfg.js";import{X as s}from"./XAxis-BQkIhLz_.js";import{Y as c}from"./YAxis-DWpHWlXJ.js";import{L as d}from"./Line-CtomJM8b.js";import{R as g}from"./ReferenceLine-Dfsn9HbH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dae3VA7E.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bja46RsQ.js";import"./index-7fTf_6iC.js";import"./index-B83TkoGo.js";import"./RechartsWrapper-zIvkgIn-.js";import"./axisSelectors-CtVsR7p-.js";import"./viewport-Y7aZOmMz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-9s0k_gSh.js";import"./index-9sB9T97Q.js";import"./renderedTicksSlice-z11cHlNs.js";import"./index-AjbDnUg_.js";import"./fillDefinitions-BWJbz9ua.js";import"./CartesianChart-DuRrafbW.js";import"./chartDataContext-zvFvQj3l.js";import"./CategoricalChart-CRbeDGOm.js";import"./getTicks-CtQvUR8m.js";import"./Text-COkWlUoF.js";import"./ZIndexLayer-81pA5aqX.js";import"./CartesianAxis-D-KUAxd3.js";import"./tags-1ets24TJ.js";import"./Layer-j6zdgyMk.js";import"./Label-D7Zeoa44.js";import"./types-6T21v-O7.js";import"./zoomAnimationRegistry-CQ5Ocw8x.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-n0GeO2bB.js";import"./step-CMKZE1Z9.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DDslpo8V.js";import"./dataEntryStyles-C6G9NFG6.js";import"./ActivePoints-BWAXs8J7.js";import"./Dot-DEugqNQ1.js";import"./Symbols-CXL1UBa2.js";import"./symbol-3jeWlR2z.js";import"./activeStyles-BYyenTz7.js";import"./ErrorBarContext-Cko8x3Tw.js";import"./SetGraphicalItem-Dccv_BKq.js";import"./useIsDotOffScreen-DEacV7xJ.js";import"./ActiveShapeUtils-D7IrUEXg.js";import"./useEffectiveDataKey-U-2-XE7f.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};

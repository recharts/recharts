import{R as e}from"./iframe-DHUvEfiU.js";import{R as i}from"./zIndexSlice-CRUSiPpQ.js";import{C as n}from"./ComposedChart-D-gtvT6U.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CkGn_rOz.js";import{X as s}from"./XAxis-Dy7zlOTp.js";import{Y as c}from"./YAxis-6oz9ZbYn.js";import{L as d}from"./Line-mB9P9btK.js";import{R as g}from"./ReferenceLine-blGoaUuE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C8OkRzg2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BdAfaXNj.js";import"./index-DwqXiqkl.js";import"./index-C5rVnuy5.js";import"./RechartsWrapper-BMun2ap1.js";import"./axisSelectors-mr3hyeaa.js";import"./polarAxisSelectors-rMhi08kN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-z7jBZ-TX.js";import"./index-ByDW-Cwa.js";import"./renderedTicksSlice-CcH1j9ic.js";import"./index-Drzpzfib.js";import"./fillDefinitions-TrKvkIUK.js";import"./CartesianChart-CxrSXvz5.js";import"./chartDataContext-DP7Kv9zN.js";import"./CategoricalChart-DY0iXUSJ.js";import"./CartesianAxis-BXFWNciL.js";import"./tags-1ets24TJ.js";import"./Layer-te4AewE4.js";import"./Text-DbbZHWIu.js";import"./ZIndexLayer-BDJe76H1.js";import"./Label-xwopqwyP.js";import"./types-BWok7-0S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-D4A4-OZB.js";import"./dataEntryStyles-CgxNznDO.js";import"./Curve-BfgQBUjU.js";import"./step-CA1C_AjY.js";import"./path-BBMZd4YL.js";import"./useAnimationId-658BqWD4.js";import"./ActivePoints-SkALt7co.js";import"./Dot--1qR0idA.js";import"./Symbols-BzsZCxqZ.js";import"./symbol-CjbwcTmU.js";import"./activeStyles-CD0Y8TQR.js";import"./ErrorBarContext-mzc6OFv0.js";import"./SetGraphicalItem-B8sTIKyx.js";import"./ActiveShapeUtils-fYwl1kR1.js";import"./useEffectiveDataKey-C6dijrMU.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};

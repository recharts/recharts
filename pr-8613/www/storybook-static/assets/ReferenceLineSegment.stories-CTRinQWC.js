import{R as e}from"./iframe-BHU9HpEU.js";import{R as i}from"./zIndexSlice-83DMiCtJ.js";import{C as n}from"./ComposedChart-D722kByB.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DSrc4J4r.js";import{X as s}from"./XAxis-D7D4QOeK.js";import{Y as c}from"./YAxis-DAeo0rAn.js";import{L as d}from"./Line-CmnuSgi9.js";import{R as g}from"./ReferenceLine-Cvp0dBhw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqEqTYQF.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-SxS6fDmV.js";import"./index-BlgD0HLw.js";import"./index-CnrO53Ku.js";import"./RechartsWrapper-ChnVUSjw.js";import"./axisSelectors-UhIs8iZv.js";import"./polarAxisSelectors-B0499V1F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8YxJ6YV1.js";import"./index-B527PBbr.js";import"./renderedTicksSlice-T8GFy8TI.js";import"./index-CFIF6jiC.js";import"./fillDefinitions-BzrR8W6V.js";import"./CartesianChart-CfFUgFxO.js";import"./chartDataContext-DeWWqLsi.js";import"./CategoricalChart-D3RZtzWg.js";import"./CartesianAxis-CDZx-FUI.js";import"./tags-1ets24TJ.js";import"./Layer-D6tehOYO.js";import"./Text-c_ZzMF0e.js";import"./ZIndexLayer-CCC2MQAZ.js";import"./Label-DeGry-jL.js";import"./types--LXKHvQ1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-C2dIsTJi.js";import"./dataEntryStyles-Br0l5907.js";import"./Curve-BKSw7W29.js";import"./step-CY9vd3_i.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Br1JWR4Y.js";import"./ActivePoints-BGljpVqB.js";import"./Dot-CIjBc4oc.js";import"./Symbols-CZGAfAZy.js";import"./symbol-CuuFcES7.js";import"./activeStyles-LXcNGpcF.js";import"./ErrorBarContext-Ct0y-tfi.js";import"./SetGraphicalItem-DFhcugcD.js";import"./ActiveShapeUtils-CyXZvzBR.js";import"./useEffectiveDataKey-CcmjYb0s.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

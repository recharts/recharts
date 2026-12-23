import{R as e}from"./iframe-B_nll4Oq.js";import{R as i}from"./zIndexSlice-D8szlU2Q.js";import{C as n}from"./ComposedChart-qqdHvkE_.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B-bUthFt.js";import{X as s}from"./XAxis-BQs1kM8N.js";import{Y as c}from"./YAxis-6CRZKymF.js";import{L as d}from"./Line-QRw0V7xY.js";import{R as g}from"./ReferenceLine-nGFNT8Wy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dj40K6lZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-juQZlVn5.js";import"./index-DqYjmyuI.js";import"./index-C9Hlw0l2.js";import"./RechartsWrapper-GfX8J1HA.js";import"./axisSelectors-BMr9kRGu.js";import"./polarAxisSelectors-CdjT7y4u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DEmHmeIX.js";import"./index-DRsBtIKv.js";import"./renderedTicksSlice-Cbt5JpjU.js";import"./index-Cj262hKb.js";import"./fillDefinitions-CQ68mGvj.js";import"./CartesianChart-BOfU25Ri.js";import"./chartDataContext-I6j3dPxk.js";import"./CategoricalChart-3TV28ua7.js";import"./CartesianAxis-CTD1HNya.js";import"./tags-1ets24TJ.js";import"./Layer-D8ksJXKW.js";import"./Text-Dq7UNNQE.js";import"./ZIndexLayer-B5MDS8QK.js";import"./Label-Dq1ARsxx.js";import"./types-CYRkbHnY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-BXk49ZRB.js";import"./dataEntryStyles-QQJKEWRD.js";import"./Curve-Dw3-yyaB.js";import"./step-CzOuqI6B.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C3bOMqlO.js";import"./ActivePoints-BBl-20_x.js";import"./Dot-D_1YJqZz.js";import"./Symbols-D4eA6DeH.js";import"./symbol-X4yqBvyP.js";import"./activeStyles-CwTEgsdT.js";import"./ErrorBarContext-wwbCVxLW.js";import"./SetGraphicalItem-C8H8PW8R.js";import"./ActiveShapeUtils-QlhTl40R.js";import"./useEffectiveDataKey-DOR49qlY.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

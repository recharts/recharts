import{R as e}from"./iframe-B9m2Iz7A.js";import{R as i}from"./zIndexSlice-FvTaWOHa.js";import{C as n}from"./ComposedChart-CS9sksx6.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Bhl5d4Qe.js";import{X as s}from"./XAxis-DHnFj2y3.js";import{Y as c}from"./YAxis-CZCYkdZL.js";import{L as d}from"./Line-DLBUgq29.js";import{R as g}from"./ReferenceLine-DB7sGXtc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BDvvGxIx.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-Wrs5NIoK.js";import"./index-bQKS3wQi.js";import"./index-g2AztlRL.js";import"./RechartsWrapper-BjxGvtn_.js";import"./axisSelectors-H5phqgna.js";import"./polarAxisSelectors-C47qH3gO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B0-wO70p.js";import"./index-DOBQCFAu.js";import"./renderedTicksSlice-NtNct4c1.js";import"./index-B-xpGHNj.js";import"./fillDefinitions-lSV3dAwh.js";import"./CartesianChart-DEmm_dBl.js";import"./chartDataContext-Z54YJtwd.js";import"./CategoricalChart--Ix8CiH-.js";import"./CartesianAxis-DXyh77bs.js";import"./Layer-B2dydQU4.js";import"./Text-qotCEX6s.js";import"./ZIndexLayer-DAyIWMeP.js";import"./Label-Bxc6jaDQ.js";import"./types-Ch8LlB0o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BLkIY3Dk.js";import"./Curve-CyCcJ3kH.js";import"./step-VgklYUtt.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D-BPdXGE.js";import"./useAnimationId-BX8efTy9.js";import"./dataEntryStyles-C5Mrx4-O.js";import"./ActivePoints-4g8s5O0W.js";import"./Dot-zsD3f83X.js";import"./activeStyles-DHVO37BV.js";import"./Symbols-BrjeQde4.js";import"./symbol-46650KDy.js";import"./ErrorBarContext-mSesIbVW.js";import"./SetGraphicalItem-BevHar7t.js";import"./ActiveShapeUtils-QxUZZH1N.js";import"./useEffectiveDataKey-fZjEMFyq.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

import{R as e}from"./iframe-Dzf52GVN.js";import{R as i}from"./zIndexSlice-lLuRlu91.js";import{C as n}from"./ComposedChart-BvtooVe-.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-WFV-x3ot.js";import{X as s}from"./XAxis-DpOss62N.js";import{Y as c}from"./YAxis-CpU6HTYY.js";import{L as d}from"./Line-DM-6az9Z.js";import{R as g}from"./ReferenceLine-Da9sXQPb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cq8M0Ffl.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-EDx42SXt.js";import"./index-CE_sjjsF.js";import"./index-CxnY4Zdg.js";import"./RechartsWrapper-DRPKwCAa.js";import"./axisSelectors-DLniweCX.js";import"./polarAxisSelectors-CEdLnJR3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DYQLgf80.js";import"./index-C8-afU5-.js";import"./renderedTicksSlice-CUXYRhsW.js";import"./index-CQ5oJLq8.js";import"./fillDefinitions-BNV8DS9A.js";import"./CartesianChart-DgrawDI0.js";import"./chartDataContext-BEBH-4v1.js";import"./CategoricalChart-UmFJkTst.js";import"./CartesianAxis-BBYLvXYz.js";import"./tags-1ets24TJ.js";import"./Layer-ZlAxxRLA.js";import"./Text-BnjCLxAy.js";import"./ZIndexLayer-DvUVfLYb.js";import"./Label-BpYgSszX.js";import"./types-BWBClRGB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DEbTOiio.js";import"./step-L-8ARYbS.js";import"./path-BBMZd4YL.js";import"./useAnimationId-27axDCfs.js";import"./dataEntryStyles-4qKKZxrR.js";import"./ActivePoints-Dil6A8K0.js";import"./Dot-CAlP-FoQ.js";import"./Symbols-DCbi5xyg.js";import"./symbol-By3DRZVP.js";import"./activeStyles-B8t27We2.js";import"./ErrorBarContext-DTLLBGCA.js";import"./SetGraphicalItem-BdLFw4GC.js";import"./useIsDotOffScreen-rR4CbD0b.js";import"./ActiveShapeUtils-BZcDmbQ7.js";import"./useEffectiveDataKey-DcRq34iR.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};

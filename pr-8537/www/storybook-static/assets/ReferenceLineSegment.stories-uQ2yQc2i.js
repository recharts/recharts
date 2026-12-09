import{R as e}from"./iframe-yFxndowK.js";import{R as i}from"./zIndexSlice-BBIWN-GI.js";import{C as n}from"./ComposedChart-O2qiSKL6.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CIAT-lMj.js";import{X as s}from"./XAxis-Bu-3v3cL.js";import{Y as c}from"./YAxis-CT_KQe7-.js";import{L as d}from"./Line-PS1UeKrJ.js";import{R as g}from"./ReferenceLine-wiIGbUUK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-W3OMmxod.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-B7HtNu47.js";import"./index-DAPunmsO.js";import"./index-BLFldjyt.js";import"./RechartsWrapper-COlhSi04.js";import"./axisSelectors-4hDmUW9A.js";import"./polarAxisSelectors-DmfQnUKM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DwKCI3nQ.js";import"./index-tBYA-U_2.js";import"./renderedTicksSlice-Cmb2WjEW.js";import"./index-2JF6q8ml.js";import"./fillDefinitions-Bu72MxTp.js";import"./CartesianChart-40N3rhwO.js";import"./chartDataContext-C0IICFYt.js";import"./CategoricalChart-Ba_3mGtM.js";import"./CartesianAxis-C4loAsQ6.js";import"./Layer-IjQ2Gg7z.js";import"./Text-CoXyO2pF.js";import"./ZIndexLayer-DLVFilzh.js";import"./Label-uHM-iDtn.js";import"./types-DfM4SGLD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getRadiusAndStrokeWidthFromDot-Bs8RKCAO.js";import"./Curve-gd6n7raO.js";import"./step-D7nps890.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CdBniuIs.js";import"./dataEntryStyles-BnmJifg4.js";import"./ActivePoints-Dchhf8TC.js";import"./Dot-8xECrmlG.js";import"./activeStyles-DWrYPpWR.js";import"./Symbols-D4tQZZo2.js";import"./symbol-Bl_0yEbX.js";import"./ErrorBarContext-CqT2yI1P.js";import"./SetGraphicalItem-CzbkjPEY.js";import"./ActiveShapeUtils-Dc8EXbfO.js";import"./useEffectiveDataKey-D0X-dGIu.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

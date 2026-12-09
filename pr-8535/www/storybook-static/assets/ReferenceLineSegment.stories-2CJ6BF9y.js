import{R as e}from"./iframe-Duadgy9c.js";import{R as i}from"./zIndexSlice-YHdPWa9w.js";import{C as n}from"./ComposedChart-Cr0K6mYb.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-XKBdfhjz.js";import{X as s}from"./XAxis-DmA6oJYl.js";import{Y as c}from"./YAxis-B26dJ3W0.js";import{L as d}from"./Line-C9DwVe50.js";import{R as g}from"./ReferenceLine-BkXZOhPC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BSpXD4j9.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CkK4qGpA.js";import"./index-DsC9h8b6.js";import"./index-Jcz6kq28.js";import"./RechartsWrapper-CixAe_6G.js";import"./axisSelectors-DIbPO2e0.js";import"./polarAxisSelectors-BlToL2c4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BDbIJgRO.js";import"./index-OFZZUq-6.js";import"./renderedTicksSlice-bNvKWVUW.js";import"./index-C3FiRBfF.js";import"./fillDefinitions-C6HgwBxT.js";import"./CartesianChart-Dt1f-FZ7.js";import"./chartDataContext-CCGeQZby.js";import"./CategoricalChart-D7ydXVNb.js";import"./CartesianAxis-BWGy6psR.js";import"./Layer-TtE_hWzj.js";import"./Text-B0bNrRmT.js";import"./ZIndexLayer-DY_BdW3X.js";import"./Label-DrrbQ9Xt.js";import"./types-kQh3k8Ci.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getRadiusAndStrokeWidthFromDot-CEqcZiXl.js";import"./Curve-B_OSE1oW.js";import"./step-DfDGhLBD.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CZ4aGbd6.js";import"./dataEntryStyles-k1rJNBZr.js";import"./ActivePoints-DjxEH_MG.js";import"./Dot-ow2zJlOn.js";import"./activeStyles-CKyQssgK.js";import"./Symbols-72MNJRq_.js";import"./symbol-XB7btxz8.js";import"./ErrorBarContext-B6-Jun_Z.js";import"./SetGraphicalItem-Buw32p1P.js";import"./ActiveShapeUtils-DPbkBMae.js";import"./useEffectiveDataKey-B-Wt_SqC.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

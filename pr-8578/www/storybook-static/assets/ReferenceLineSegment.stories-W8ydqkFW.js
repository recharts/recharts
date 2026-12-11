import{R as e}from"./iframe-BEGKlIO_.js";import{R as i}from"./zIndexSlice-BRs4IkVV.js";import{C as n}from"./ComposedChart-DCsjzBIJ.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Bro2U6qt.js";import{X as s}from"./XAxis-CVyMCMXl.js";import{Y as c}from"./YAxis-B0DSs-ud.js";import{L as d}from"./Line-joCT26ZG.js";import{R as g}from"./ReferenceLine-CSx16GRi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BTGYkn_n.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BEjcD3TO.js";import"./index-DIs7JlZ2.js";import"./index-BvSpe8L0.js";import"./RechartsWrapper-DNGuAdaw.js";import"./axisSelectors-UFlVK4DI.js";import"./polarAxisSelectors-4kSV1V4i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CSIGRzoE.js";import"./index-PTKrsdJs.js";import"./renderedTicksSlice-B8oYNoSc.js";import"./index-BUOJrhUK.js";import"./fillDefinitions-QaWzbXi4.js";import"./CartesianChart-zpjTkQpD.js";import"./chartDataContext-VsPL56Y4.js";import"./CategoricalChart-BjlcrSl1.js";import"./CartesianAxis-B7GHxSD3.js";import"./tags-1ets24TJ.js";import"./Layer-ChirSrg-.js";import"./Text-MDDhyRnD.js";import"./ZIndexLayer-CRbkn2pL.js";import"./Label-DFw6j8cP.js";import"./types-BWgV5Wry.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DDUTU6hT.js";import"./Curve-CmCi8Ywo.js";import"./step-Cmiw8wbz.js";import"./path-BBMZd4YL.js";import"./useAnimationId-SA_uEYq1.js";import"./dataEntryStyles-BMvQ898V.js";import"./ActivePoints-Dh9wk6Ln.js";import"./Dot-BCZGfuJW.js";import"./activeStyles-Dn5-kupk.js";import"./Symbols-AzPmKz60.js";import"./symbol-CXx8TY5v.js";import"./ErrorBarContext-j_jS2hQr.js";import"./SetGraphicalItem-DJYrFsP4.js";import"./ActiveShapeUtils-DfJwJ4E3.js";import"./useEffectiveDataKey-B0joIjHg.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

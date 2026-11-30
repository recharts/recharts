import{R as e}from"./iframe-DzctL-io.js";import{R as i}from"./zIndexSlice-C_CcjPbz.js";import{C as n}from"./ComposedChart-CV_rZOAG.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Wqzl2_T6.js";import{X as s}from"./XAxis-CtmcOFYI.js";import{Y as c}from"./YAxis-BdsbTlN6.js";import{L as d}from"./Line-C1awWJYe.js";import{R as g}from"./ReferenceLine-qP3CEjSZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQwXoPmg.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cm_VK35t.js";import"./index-BvpAkJXW.js";import"./index-BgCwlXEI.js";import"./RechartsWrapper-Bp7cqU54.js";import"./axisSelectors-Bv8VGyNb.js";import"./polarAxisSelectors-khRYpj_3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-foMpXXTb.js";import"./index-BSgjLP64.js";import"./index-KwPuOxaG.js";import"./renderedTicksSlice-B7uu4mDL.js";import"./index-BJL6DVaV.js";import"./fillDefinitions-SOwDLjci.js";import"./CartesianChart-DaGHullx.js";import"./chartDataContext-BgUXdIod.js";import"./CategoricalChart-iAiyPvwz.js";import"./CartesianAxis-CnodBHim.js";import"./Layer-BjkMlBdU.js";import"./Text-CLM2iP5Z.js";import"./ZIndexLayer-fXqm8S09.js";import"./Label-DBnD10yb.js";import"./types-BOyOGi4v.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BCXCgpnw.js";import"./Curve-D8f_ffJa.js";import"./step-Dy4dJX88.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dd-j8I0z.js";import"./ActivePoints-pohzBhX5.js";import"./Dot-5g872BAD.js";import"./activeStyles-Da3uI_4r.js";import"./useAnimationId-CT3wDPUa.js";import"./Symbols-C7ujwxi8.js";import"./symbol-OEsp9Yqa.js";import"./ErrorBarContext-FR7Zbupw.js";import"./SetGraphicalItem-CV8E1SeS.js";import"./ActiveShapeUtils-DNBdLUJk.js";import"./useEffectiveDataKey-B5IlNISf.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

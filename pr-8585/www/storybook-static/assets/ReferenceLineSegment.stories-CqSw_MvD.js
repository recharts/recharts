import{R as e}from"./iframe-Dyt_QbkA.js";import{R as i}from"./zIndexSlice-DNxkzd79.js";import{C as n}from"./ComposedChart-BNpdryK0.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-S_FCnN6O.js";import{X as s}from"./XAxis-Dj9VPzsX.js";import{Y as c}from"./YAxis-BYtD6eSc.js";import{L as d}from"./Line-BqheZBoF.js";import{R as g}from"./ReferenceLine-DY5dc1sv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DEUFXFpP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DDiQhSLi.js";import"./index-DDeEtdT1.js";import"./index-BVxPVNDb.js";import"./RechartsWrapper-40v_iH86.js";import"./axisSelectors-sKzdmKaU.js";import"./polarAxisSelectors-BBUS-fCO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DrYbbaru.js";import"./index-CGMCBYBl.js";import"./renderedTicksSlice-bnzsxvbl.js";import"./index-CV3VEnRW.js";import"./fillDefinitions-DvXcEfYo.js";import"./CartesianChart-C1va3cOc.js";import"./chartDataContext-c59IpMHB.js";import"./CategoricalChart-oVW5zCI5.js";import"./CartesianAxis-B5Q1DENx.js";import"./tags-1ets24TJ.js";import"./Layer-B4EOol-W.js";import"./Text-kSJ17DqL.js";import"./ZIndexLayer-Buy5B2c2.js";import"./Label-CJ4GZIlc.js";import"./types-DbFCsF4M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BGRA7K3y.js";import"./Curve-BSqB1_PG.js";import"./step-D-wSg3ld.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Bf4fdX0M.js";import"./dataEntryStyles-CHYNEsgq.js";import"./ActivePoints-DhVxQilR.js";import"./Dot-CWMLEmFl.js";import"./activeStyles-DfIK1zsw.js";import"./Symbols-BYYTdVJT.js";import"./symbol-f7WYSxOv.js";import"./ErrorBarContext-CBg5taTe.js";import"./SetGraphicalItem-D9IzQ4no.js";import"./ActiveShapeUtils-BD-XIS_J.js";import"./useEffectiveDataKey-BBsNh3E2.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

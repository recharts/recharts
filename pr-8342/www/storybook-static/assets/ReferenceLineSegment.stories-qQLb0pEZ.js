import{R as e}from"./iframe-DhOEC_qw.js";import{R as i}from"./zIndexSlice-CzLE3Qe9.js";import{C as n}from"./ComposedChart-BppTBg3a.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CLo8PC-z.js";import{X as s}from"./XAxis-e45pm8q8.js";import{Y as c}from"./YAxis-CEXuafCj.js";import{L as d}from"./Line-BPdP_dgq.js";import{R as g}from"./ReferenceLine-Cm31NC2a.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-h0ODYirK.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-LSuXxbIj.js";import"./index-Cv71of_I.js";import"./index-BCqwfwVx.js";import"./RechartsWrapper-B-GT3Kv8.js";import"./axisSelectors-qpFC53ZA.js";import"./polarAxisSelectors-58FKv77D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CHenngTY.js";import"./index-COKKf_k6.js";import"./index-CO4jyV9L.js";import"./renderedTicksSlice-CkhHIjKk.js";import"./index-DCT0vr9A.js";import"./fillDefinitions-BHHe33OW.js";import"./CartesianChart-Du4vGCFw.js";import"./chartDataContext-BhOs5_ne.js";import"./CategoricalChart-CWTi5mmU.js";import"./CartesianAxis-CoA1MVqP.js";import"./Layer-Djz-EMaP.js";import"./Text-Cq1QuCI3.js";import"./ZIndexLayer-DOI9JIsU.js";import"./Label-DEWlbn3W.js";import"./types-C0kFfdZ0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-IYzHeFXX.js";import"./Curve-B4gKL_D4.js";import"./step-6-ZrsYxx.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-DIQT1m5g.js";import"./ActivePoints-DOb95ZiL.js";import"./Dot-Yt0gEtzo.js";import"./activeStyles-Knw5fXj9.js";import"./useAnimationId-By9WiNax.js";import"./Symbols-Bu6LC_GK.js";import"./symbol-CtdI88sD.js";import"./ErrorBarContext-DDsKaIJs.js";import"./SetGraphicalItem-D4wuaFcB.js";import"./ActiveShapeUtils-D0OeAS02.js";import"./useEffectiveDataKey-DK5-xzcN.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

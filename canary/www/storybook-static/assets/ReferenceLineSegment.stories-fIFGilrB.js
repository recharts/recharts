import{R as e}from"./iframe-BXcSzLAx.js";import{R as i}from"./zIndexSlice-KMNx82eO.js";import{C as n}from"./ComposedChart-iw1IMdZY.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Czu74ifn.js";import{X as s}from"./XAxis-S9ghhAcd.js";import{Y as c}from"./YAxis-XjYeifD0.js";import{L as d}from"./Line-vN4nGT4x.js";import{R as g}from"./ReferenceLine-CnK60MEH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CIWc_sqg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-3FCYqWZV.js";import"./index-DtqvAoe0.js";import"./index-CFRSLR7B.js";import"./RechartsWrapper-CMhpovKc.js";import"./axisSelectors-CxZrvSMu.js";import"./polarAxisSelectors-iIYYUGIV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D9_QSRIS.js";import"./index-M4MO1_k2.js";import"./renderedTicksSlice-CitusNkc.js";import"./index-CuvqjH0y.js";import"./fillDefinitions-u0M9in2P.js";import"./CartesianChart-CpTwbQXX.js";import"./chartDataContext-BgsfNlWQ.js";import"./CategoricalChart-BWjB8xj2.js";import"./CartesianAxis-nW3g4Afv.js";import"./tags-1ets24TJ.js";import"./Layer-FnykxLRU.js";import"./Text-BnxBw_RV.js";import"./ZIndexLayer-DdFQjJNs.js";import"./Label-47J30V5t.js";import"./types-vhLeJWxK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-KtMlclUp.js";import"./Curve-CZ840USS.js";import"./step-CjClHh35.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DbBbv8xg.js";import"./dataEntryStyles-CwJNzHGc.js";import"./ActivePoints-CS_Dj85s.js";import"./Dot-lrlteoaH.js";import"./activeStyles-DNpcMQ7V.js";import"./Symbols-mrTZezqZ.js";import"./symbol-BDAaJlsq.js";import"./ErrorBarContext-C-lk9DRY.js";import"./SetGraphicalItem-HrlZfT0o.js";import"./ActiveShapeUtils-DqR354C0.js";import"./useEffectiveDataKey-C8Z73Jpj.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

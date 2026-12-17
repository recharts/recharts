import{R as e}from"./iframe-DkI7AxNy.js";import{R as i}from"./zIndexSlice-DUtlLSVy.js";import{C as n}from"./ComposedChart-BqgqvRh2.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DhdQOmW6.js";import{X as s}from"./XAxis-BlTj3qSe.js";import{Y as c}from"./YAxis-BXXKGDnw.js";import{L as d}from"./Line-Do-5_uSA.js";import{R as g}from"./ReferenceLine-1TEciX1-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BX2N-6Zm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DBkhur-z.js";import"./index-UfLQ117P.js";import"./index-DrjVzL2x.js";import"./RechartsWrapper-D9QFgefz.js";import"./axisSelectors-D6-pPTzY.js";import"./polarAxisSelectors-CxLr9SDH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8NhOQnT4.js";import"./index-D9UxV_BF.js";import"./renderedTicksSlice-BdDC14xT.js";import"./index-BseWBipC.js";import"./fillDefinitions-C9pU1Ni0.js";import"./CartesianChart-UEMa6PK6.js";import"./chartDataContext-DzlxxKTE.js";import"./CategoricalChart-CK2lmkR9.js";import"./CartesianAxis-CHB0FcVj.js";import"./tags-1ets24TJ.js";import"./Layer-BRuLR50D.js";import"./Text-CVlsF6Eh.js";import"./ZIndexLayer-Bq3ZtFY7.js";import"./Label-B_0P_Bzf.js";import"./types-B2gkiDU1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-BxN60S30.js";import"./dataEntryStyles-CIsaa1Ed.js";import"./Curve-BM9wnBbj.js";import"./step-p4_Ei4XC.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BezCjxqk.js";import"./ActivePoints-2kUBsfpU.js";import"./Dot-DKWELDXI.js";import"./Symbols-DMFoDkW7.js";import"./symbol-4w79xjWe.js";import"./activeStyles-DxQuOQvy.js";import"./ErrorBarContext-D7YkL8in.js";import"./SetGraphicalItem-Cko4JjLQ.js";import"./ActiveShapeUtils-DzmPcg37.js";import"./useEffectiveDataKey-BMnCc46X.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

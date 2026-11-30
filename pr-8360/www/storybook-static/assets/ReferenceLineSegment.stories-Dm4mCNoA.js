import{R as e}from"./iframe-GYZAJCjy.js";import{R as i}from"./zIndexSlice-DDeEH65x.js";import{C as n}from"./ComposedChart-Dzgk0B42.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B9RXWm7F.js";import{X as s}from"./XAxis-BOeaPG5t.js";import{Y as c}from"./YAxis-EuzV_tlu.js";import{L as d}from"./Line-DpMTyd3F.js";import{R as g}from"./ReferenceLine-M6eWY0Vw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Da3htUaD.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CaqhMuK-.js";import"./index-DcFHrK4-.js";import"./index-B5d7QCZw.js";import"./RechartsWrapper-D6F-pKT3.js";import"./axisSelectors-CjIMkMgf.js";import"./polarAxisSelectors-DCuEXnVn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DzZrch9d.js";import"./index-z_xvl1ou.js";import"./index-BaTDhg2E.js";import"./renderedTicksSlice-D2Ai9ffz.js";import"./index-DMqPkb5S.js";import"./fillDefinitions-DwyPz51y.js";import"./CartesianChart-DEqAeNQg.js";import"./chartDataContext-Do1ABkEB.js";import"./CategoricalChart-C-IKlHWP.js";import"./CartesianAxis-nKuXAsUs.js";import"./Layer-CsDDUWYp.js";import"./Text-B2wC1jWO.js";import"./ZIndexLayer-wLN2oukr.js";import"./Label-BAOm-EDk.js";import"./types-YCGbzonA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-x4QCVNb9.js";import"./Curve-CF-e25er.js";import"./step-BrY0Rjuk.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CsZidin6.js";import"./ActivePoints-CC8sfNG-.js";import"./Dot-BmlUX1Vw.js";import"./activeStyles-33gwe_Z5.js";import"./useAnimationId-qa-11czf.js";import"./Symbols-vDOtDcIa.js";import"./symbol-DvcWT2rS.js";import"./ErrorBarContext-xjGj-KaR.js";import"./SetGraphicalItem-BPI2-Sl3.js";import"./ActiveShapeUtils-fJ-BFUfC.js";import"./useEffectiveDataKey-C0aDgsIF.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

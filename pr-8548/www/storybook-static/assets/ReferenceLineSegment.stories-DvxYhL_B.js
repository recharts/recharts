import{R as e}from"./iframe-CUqUbypN.js";import{R as i}from"./zIndexSlice-lC-_4PIL.js";import{C as n}from"./ComposedChart-BnnKnLw6.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Cy32Imsi.js";import{X as s}from"./XAxis-Bw2ULL2n.js";import{Y as c}from"./YAxis-BeusLg1P.js";import{L as d}from"./Line-B96wIR0c.js";import{R as g}from"./ReferenceLine-BBbiHxJY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CuxzPoai.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CF3XCepy.js";import"./index-Be0ChJgE.js";import"./index-CakDLVN9.js";import"./RechartsWrapper-DbmU80Rr.js";import"./axisSelectors-C1s2Rc9T.js";import"./polarAxisSelectors-B640eVEr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C1dbBySf.js";import"./index-BIIjk4Mw.js";import"./renderedTicksSlice-C_aymDY6.js";import"./index-E4o02hlo.js";import"./fillDefinitions-Je4cSJw2.js";import"./CartesianChart-Dxg8urf9.js";import"./chartDataContext-lgh5OIAI.js";import"./CategoricalChart-BWOx6MaM.js";import"./CartesianAxis-LEAmvGk9.js";import"./tags-1ets24TJ.js";import"./Layer-8rtJ-vac.js";import"./Text-cDvGv4tx.js";import"./ZIndexLayer-cTNMPcUz.js";import"./Label-B1xfWxoz.js";import"./types-DJz07Q7u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-KaApuN9v.js";import"./Curve-Bf6uiowJ.js";import"./step-Dn_kUMju.js";import"./path-BBMZd4YL.js";import"./useAnimationId-OKdHl6Hy.js";import"./dataEntryStyles-EPaO6kc6.js";import"./ActivePoints-tR5m9wfN.js";import"./Dot-DExCjN5E.js";import"./activeStyles-d8E7sJJH.js";import"./Symbols-B0jEdaU4.js";import"./symbol-CAG0Lum6.js";import"./ErrorBarContext-OyZA6WIG.js";import"./SetGraphicalItem-DXjXqKG7.js";import"./ActiveShapeUtils-DVsqctSl.js";import"./useEffectiveDataKey-DN_0lQoy.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

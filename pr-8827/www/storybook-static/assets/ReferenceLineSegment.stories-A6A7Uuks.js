import{R as e}from"./iframe-DmYo39JO.js";import{R as i}from"./zIndexSlice-D7syRru4.js";import{C as n}from"./ComposedChart-Cc-6wrVX.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BDd00RuC.js";import{X as s}from"./XAxis-QDIpI0jo.js";import{Y as c}from"./YAxis-CNmV5H4J.js";import{L as d}from"./Line-X097E5Rv.js";import{R as g}from"./ReferenceLine-BOV7x98p.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BsypGlEG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-0ecgrPar.js";import"./index-B0RsrL33.js";import"./index-CmK3nMU-.js";import"./RechartsWrapper-D8yWmEQv.js";import"./axisSelectors-Dr4PZyqv.js";import"./polarAxisSelectors-CcZoeIfU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Cst1av9r.js";import"./index-be1_5ROi.js";import"./renderedTicksSlice-BvlTPc7F.js";import"./index--nTNRQhH.js";import"./fillDefinitions-CR7kGSJ3.js";import"./CartesianChart-DN-ZmFVq.js";import"./chartDataContext-Xe4uQK0T.js";import"./CategoricalChart-Cje0VtHW.js";import"./CartesianAxis-BGMfsM3f.js";import"./tags-1ets24TJ.js";import"./Layer-BmaQEn9w.js";import"./Text-2aEYWJLL.js";import"./ZIndexLayer-C0LXS0id.js";import"./Label-WjQJDw3l.js";import"./types-C9e7SkeD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-4iUrLiEH.js";import"./step-C_Ro7-cy.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Cy6zrXMx.js";import"./useAnimationId-BrM7ORE5.js";import"./dataEntryStyles-UuwguCF1.js";import"./ActivePoints-BSJqqF9-.js";import"./Dot-CNwF7Jma.js";import"./Symbols-CH6q0IRX.js";import"./symbol-cyTzpLhE.js";import"./activeStyles-_BUiwJNo.js";import"./ErrorBarContext-CqbqEdXK.js";import"./SetGraphicalItem-B7r4SWHu.js";import"./useIsDotOffScreen-BkbTCJ8f.js";import"./ActiveShapeUtils-BK1XwUN8.js";import"./useEffectiveDataKey-CGpmi_-N.js";import"./CartesianScaleHelper-C9Oze4oB.js";const fe={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},he=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,he as __namedExportsOrder,fe as default};

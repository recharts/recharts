import{R as e}from"./iframe-D_UA44Z2.js";import{R as i}from"./zIndexSlice-DoSFAE0d.js";import{C as n}from"./ComposedChart-B0wSXRgi.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BDsAiMb4.js";import{X as s}from"./XAxis-Dg8S25q3.js";import{Y as c}from"./YAxis-DjjW8s4k.js";import{L as d}from"./Line-DcgfGDtZ.js";import{R as g}from"./ReferenceLine-CDbf9Qqq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLhmCv1Y.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CeCSWYzl.js";import"./index-ByT82Mrl.js";import"./index-D2ehUiTp.js";import"./RechartsWrapper-Bja_bOSm.js";import"./axisSelectors-DTNVJueF.js";import"./polarAxisSelectors-1RieWhVB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cl87krNN.js";import"./index-DeXrKu_J.js";import"./renderedTicksSlice-C-uSUFlz.js";import"./index-xE9BX1bT.js";import"./fillDefinitions-ByJMsADx.js";import"./CartesianChart-xK7sWv1b.js";import"./chartDataContext-CaS1VbVn.js";import"./CategoricalChart-CAioWxUE.js";import"./CartesianAxis-DNUlN8Sy.js";import"./tags-1ets24TJ.js";import"./Layer-Djbc_qRc.js";import"./Text-Boim-d--.js";import"./ZIndexLayer-Cs0U52je.js";import"./Label-CTVwOPyt.js";import"./types-B_1pufCo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-ByRS6iVD.js";import"./dataEntryStyles-Bzb-q3SF.js";import"./Curve-BouWf1xl.js";import"./step-BjHa7gCY.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BfpDi-C-.js";import"./ActivePoints-f_qYNmqD.js";import"./Dot-EdsNWkAG.js";import"./Symbols-DZdOPuyF.js";import"./symbol-BNUGaA7i.js";import"./activeStyles-CrB5oCJ3.js";import"./ErrorBarContext-BZaYP9w4.js";import"./SetGraphicalItem-BgiTUnlM.js";import"./ActiveShapeUtils-irXaKbqx.js";import"./useEffectiveDataKey-CsbQoN04.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

import{R as e}from"./iframe-CYqf7mCk.js";import{R as i}from"./zIndexSlice-DqONaDym.js";import{C as n}from"./ComposedChart-MpmNekd7.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DA62pAgV.js";import{X as s}from"./XAxis-D4F6ARWt.js";import{Y as c}from"./YAxis-BNYU8MkS.js";import{L as d}from"./Line-CAMueTk1.js";import{R as g}from"./ReferenceLine-DAXhuKIk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLe8w6bx.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DwDObLqs.js";import"./index-D_Udw7MK.js";import"./index-kH8Oy67M.js";import"./RechartsWrapper-MrhJX1tl.js";import"./axisSelectors-0MzsLcU0.js";import"./polarAxisSelectors-C8joaj0_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-sfxRkdBj.js";import"./index-BMCYX_3W.js";import"./renderedTicksSlice-CfSrApxA.js";import"./index-DFnI_Eur.js";import"./fillDefinitions-CKd4-b3h.js";import"./CartesianChart-BnS7_Psl.js";import"./chartDataContext-Deqk0ZmC.js";import"./CategoricalChart-BF2mjcXC.js";import"./CartesianAxis-CJUyJrQZ.js";import"./tags-1ets24TJ.js";import"./Layer-Co0QsTXH.js";import"./Text-D__sUIgm.js";import"./ZIndexLayer-hE2UqFuc.js";import"./Label-DE37C7u-.js";import"./types-DLpWs_5n.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BadEaWUU.js";import"./Curve-C_cMLSJv.js";import"./step-CwCAoWC2.js";import"./path-BBMZd4YL.js";import"./useAnimationId-rGhL81YG.js";import"./dataEntryStyles-C2j3c6JQ.js";import"./ActivePoints-D-Ja7ZYv.js";import"./Dot-Dkxk--mG.js";import"./activeStyles-DQlaU700.js";import"./Symbols-RjR-7sAH.js";import"./symbol-Begw4ikV.js";import"./ErrorBarContext-DUdGpw6Q.js";import"./SetGraphicalItem-D2tte9xz.js";import"./ActiveShapeUtils-B9hUjzBn.js";import"./useEffectiveDataKey-DiTs3qOn.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

import{R as e}from"./iframe-BFYJs7_m.js";import{R as i}from"./zIndexSlice-CmpLA5XD.js";import{C as n}from"./ComposedChart-B5mTb_t6.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DYgvxAQ9.js";import{X as s}from"./XAxis-CCnRfWgP.js";import{Y as c}from"./YAxis-BrEcTmCW.js";import{L as d}from"./Line-CwLSqenL.js";import{R as g}from"./ReferenceLine-oKep608_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDQ-H3t_.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cz48utl5.js";import"./index-CDrwZtNP.js";import"./index-ClzpYuwm.js";import"./RechartsWrapper-R6Nsloj4.js";import"./axisSelectors-CJT5Kt-p.js";import"./polarAxisSelectors-mhK5QntG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-s0n6BGcV.js";import"./index-Df-UvbfW.js";import"./index-CmkCJwKJ.js";import"./renderedTicksSlice-CGWrR1OZ.js";import"./index-ByEVpRNE.js";import"./fillDefinitions-BjEpJ2cR.js";import"./CartesianChart-DAhSPgbw.js";import"./chartDataContext-oWU6GDvP.js";import"./CategoricalChart-BYR3S7U4.js";import"./CartesianAxis-C7gYA77s.js";import"./Layer-huD2PsLK.js";import"./Text-V9kfNSxU.js";import"./ZIndexLayer-CkdCCA1g.js";import"./Label-BjXA11F8.js";import"./types-DFkTuOES.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-VsZPJFDL.js";import"./Curve-BcvmLWNI.js";import"./step-DwbBRlZK.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-C_Xb_LhH.js";import"./ActivePoints-DRm8ajfA.js";import"./Dot-BJzMEB-4.js";import"./activeStyles-Db50eKfR.js";import"./useAnimationId-ClqpbCbW.js";import"./Symbols-ASSD5zA5.js";import"./symbol-CvPmmeSJ.js";import"./ErrorBarContext-DS5dH7Ug.js";import"./SetGraphicalItem-BAeOOAN7.js";import"./ActiveShapeUtils-BY3HalOU.js";import"./useEffectiveDataKey-rNzBPVVN.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

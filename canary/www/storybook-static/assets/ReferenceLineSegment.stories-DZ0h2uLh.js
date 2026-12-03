import{R as e}from"./iframe-OjOHNDdg.js";import{R as i}from"./zIndexSlice-Dfxo36Wg.js";import{C as n}from"./ComposedChart-DmU7CYvM.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CIwS3uZ4.js";import{X as s}from"./XAxis-_zLaSDpU.js";import{Y as c}from"./YAxis-Dn6H9rXa.js";import{L as d}from"./Line-CKeSPFNM.js";import{R as g}from"./ReferenceLine-BF-9QNTF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-84XZ6GW1.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DDZTPaYE.js";import"./index-C5p6eujf.js";import"./index-CoIEx2NH.js";import"./RechartsWrapper-CLalLxnl.js";import"./axisSelectors-DKTJkEvF.js";import"./polarAxisSelectors-DmTRxYoY.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BYvDOzHo.js";import"./index-D5NzgEnj.js";import"./index-DfvG2a3C.js";import"./renderedTicksSlice-CtaBfb6T.js";import"./index-Btalq1Y7.js";import"./fillDefinitions-BBQoItyl.js";import"./CartesianChart-CeCaCIDm.js";import"./chartDataContext-sBe6e4AX.js";import"./CategoricalChart-dao3ZN3z.js";import"./CartesianAxis-BHIXckrz.js";import"./Layer-B41CiNVH.js";import"./Text-CnglbL_E.js";import"./ZIndexLayer-CMxm8wfW.js";import"./Label-C_FM9OHe.js";import"./types-Bw6lI5Fv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BYGFhxTA.js";import"./Curve-BCHXKs6D.js";import"./step-CNco5hHl.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DX7wPLiR.js";import"./dataEntryStyles-Dlqv29lt.js";import"./ActivePoints-BKiBGMUC.js";import"./Dot-ICxoRqLn.js";import"./activeStyles-D2KQofY9.js";import"./useAnimationId-DoxnEJQD.js";import"./Symbols-Bf8XSI4o.js";import"./symbol-CIRyXCIe.js";import"./ErrorBarContext-ZIiXolko.js";import"./SetGraphicalItem-5otbSzz5.js";import"./ActiveShapeUtils-Dih5sKGT.js";import"./useEffectiveDataKey-U0ycUmLc.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};

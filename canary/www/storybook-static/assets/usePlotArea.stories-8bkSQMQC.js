import{R as t}from"./iframe-OjOHNDdg.js";import{z as a}from"./RechartsWrapper-CLalLxnl.js";import{R as p}from"./zIndexSlice-Dfxo36Wg.js";import{C as n}from"./ComposedChart-DmU7CYvM.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CKeSPFNM.js";import{X as l}from"./XAxis-_zLaSDpU.js";import{Y as h}from"./YAxis-Dn6H9rXa.js";import{L as c}from"./Legend-BlNyugYI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-84XZ6GW1.js";import"./get-cmkoey9f.js";import"./axisSelectors-DKTJkEvF.js";import"./redux-toolkit.esm-DDZTPaYE.js";import"./index-C5p6eujf.js";import"./index-CoIEx2NH.js";import"./polarAxisSelectors-DmTRxYoY.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BYvDOzHo.js";import"./index-D5NzgEnj.js";import"./index-DfvG2a3C.js";import"./renderedTicksSlice-CtaBfb6T.js";import"./index-Btalq1Y7.js";import"./fillDefinitions-BBQoItyl.js";import"./CartesianChart-CeCaCIDm.js";import"./chartDataContext-sBe6e4AX.js";import"./CategoricalChart-dao3ZN3z.js";import"./getRadiusAndStrokeWidthFromDot-BYGFhxTA.js";import"./Layer-B41CiNVH.js";import"./Curve-BCHXKs6D.js";import"./types-Bw6lI5Fv.js";import"./step-CNco5hHl.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DX7wPLiR.js";import"./dataEntryStyles-Dlqv29lt.js";import"./Label-C_FM9OHe.js";import"./Text-CnglbL_E.js";import"./ZIndexLayer-CMxm8wfW.js";import"./ActivePoints-BKiBGMUC.js";import"./Dot-ICxoRqLn.js";import"./activeStyles-D2KQofY9.js";import"./useAnimationId-DoxnEJQD.js";import"./Symbols-Bf8XSI4o.js";import"./symbol-CIRyXCIe.js";import"./ErrorBarContext-ZIiXolko.js";import"./SetGraphicalItem-5otbSzz5.js";import"./ActiveShapeUtils-Dih5sKGT.js";import"./useEffectiveDataKey-U0ycUmLc.js";import"./CartesianAxis-BHIXckrz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-CuGCW8Ql.js";import"./uniqBy-BQdp0tAn.js";import"./iteratee-BQX0Fq4I.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};

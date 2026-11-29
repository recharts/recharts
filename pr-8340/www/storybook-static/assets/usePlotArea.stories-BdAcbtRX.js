import{R as t}from"./iframe-BFYJs7_m.js";import{z as a}from"./RechartsWrapper-R6Nsloj4.js";import{R as p}from"./zIndexSlice-CmpLA5XD.js";import{C as n}from"./ComposedChart-B5mTb_t6.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CwLSqenL.js";import{X as l}from"./XAxis-CCnRfWgP.js";import{Y as h}from"./YAxis-BrEcTmCW.js";import{L as c}from"./Legend-BFowlZ9M.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDQ-H3t_.js";import"./get-CjriyByo.js";import"./axisSelectors-CJT5Kt-p.js";import"./redux-toolkit.esm-Cz48utl5.js";import"./index-CDrwZtNP.js";import"./index-ClzpYuwm.js";import"./polarAxisSelectors-mhK5QntG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-s0n6BGcV.js";import"./index-Df-UvbfW.js";import"./index-CmkCJwKJ.js";import"./renderedTicksSlice-CGWrR1OZ.js";import"./index-ByEVpRNE.js";import"./fillDefinitions-BjEpJ2cR.js";import"./CartesianChart-DAhSPgbw.js";import"./chartDataContext-oWU6GDvP.js";import"./CategoricalChart-BYR3S7U4.js";import"./getRadiusAndStrokeWidthFromDot-VsZPJFDL.js";import"./Layer-huD2PsLK.js";import"./Curve-BcvmLWNI.js";import"./types-DFkTuOES.js";import"./step-DwbBRlZK.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-C_Xb_LhH.js";import"./Label-BjXA11F8.js";import"./Text-V9kfNSxU.js";import"./ZIndexLayer-CkdCCA1g.js";import"./ActivePoints-DRm8ajfA.js";import"./Dot-BJzMEB-4.js";import"./activeStyles-Db50eKfR.js";import"./useAnimationId-ClqpbCbW.js";import"./Symbols-ASSD5zA5.js";import"./symbol-CvPmmeSJ.js";import"./ErrorBarContext-DS5dH7Ug.js";import"./SetGraphicalItem-BAeOOAN7.js";import"./ActiveShapeUtils-BY3HalOU.js";import"./useEffectiveDataKey-rNzBPVVN.js";import"./CartesianAxis-C7gYA77s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-DUOrqE_I.js";import"./uniqBy-D59cO64u.js";import"./iteratee-g0z7AesN.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};

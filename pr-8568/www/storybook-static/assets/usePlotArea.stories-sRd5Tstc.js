import{R as t}from"./iframe-Cd3IroW9.js";import{x as a}from"./RechartsWrapper-DaX_7MM9.js";import{R as p}from"./zIndexSlice-OZxzAI_J.js";import{C as n}from"./ComposedChart-fylfHklR.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CkEcbMTV.js";import{X as l}from"./XAxis-DHbE7yYL.js";import{Y as h}from"./YAxis-DtR5Nbwm.js";import{L as c}from"./Legend-CWbqqTjJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CcL6yZxX.js";import"./get-DkFe6FfX.js";import"./axisSelectors-u_sVkHV_.js";import"./redux-toolkit.esm-lNLGqcr8.js";import"./index-BOCrBFrL.js";import"./index-BW7oQl1N.js";import"./polarAxisSelectors-g-1zm_33.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dt8EMGkE.js";import"./index-DZxnSg28.js";import"./renderedTicksSlice-6F3og6JS.js";import"./index-ClVqSlcH.js";import"./fillDefinitions-BDm50gdl.js";import"./CartesianChart-_rWp_ydX.js";import"./chartDataContext-DK--kmsR.js";import"./CategoricalChart-B0rBY0ia.js";import"./getRadiusAndStrokeWidthFromDot-DaJ6kJd8.js";import"./Layer-DamsfFTk.js";import"./Curve-BQLeCiFH.js";import"./types-C8Y1cOWE.js";import"./step-Bs9WPUpt.js";import"./path-BBMZd4YL.js";import"./useAnimationId-7Vq5ZJlr.js";import"./dataEntryStyles-CRFM24Zt.js";import"./Label-Cug3oAzD.js";import"./Text-CkAAoveM.js";import"./ZIndexLayer-Cr808BZS.js";import"./ActivePoints-GT-v0H2V.js";import"./Dot-CzR2eqHT.js";import"./activeStyles-BFEJh4cd.js";import"./Symbols-yKhT1X01.js";import"./symbol-Ae2PjjvW.js";import"./ErrorBarContext-BLltJtYD.js";import"./SetGraphicalItem-fm-Wa8PA.js";import"./ActiveShapeUtils-C1FUChjw.js";import"./useEffectiveDataKey-CQFZ5wVa.js";import"./CartesianAxis--kyVUkLs.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};

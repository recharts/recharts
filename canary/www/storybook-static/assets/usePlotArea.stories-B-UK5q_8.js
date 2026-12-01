import{R as t}from"./iframe-fUPHPeot.js";import{z as a}from"./RechartsWrapper-BUHp55FP.js";import{R as p}from"./zIndexSlice-Bi1HWF2m.js";import{C as n}from"./ComposedChart-CA6tW70h.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-IEnXN_2S.js";import{X as l}from"./XAxis-CgCwmujR.js";import{Y as h}from"./YAxis-BdeXQybb.js";import{L as c}from"./Legend-CZUza0xK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sPBhyWt9.js";import"./get-CjriyByo.js";import"./axisSelectors-DbPpkJr0.js";import"./redux-toolkit.esm-DO9tceGH.js";import"./index-DRitE_qt.js";import"./index-Bd9nS5bv.js";import"./polarAxisSelectors-pEEiDLVH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Co9qAk6R.js";import"./index-CL5v_iE4.js";import"./index-DDBKdoaN.js";import"./renderedTicksSlice-oBBOTOqu.js";import"./index-BjlkrRZL.js";import"./fillDefinitions-BsA1pEt5.js";import"./CartesianChart-BMowLeJM.js";import"./chartDataContext-CPYW2B-s.js";import"./CategoricalChart-DogSfifR.js";import"./getRadiusAndStrokeWidthFromDot-B27-jsNX.js";import"./Layer-Beynr2jS.js";import"./Curve-wStQI3v_.js";import"./types-D3e4qLVX.js";import"./step-Ns7sMvUg.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-sAqCjt1x.js";import"./dataEntryStyles-Borw-gth.js";import"./Label-Z99l7L3p.js";import"./Text-k2K_vs-Y.js";import"./ZIndexLayer-CYHksv_a.js";import"./ActivePoints-ByPeX4zu.js";import"./Dot-C0aASPg4.js";import"./activeStyles-C9ZDH7nt.js";import"./useAnimationId-DM0bX0eL.js";import"./Symbols-DraJyb6l.js";import"./symbol-DORWFYgD.js";import"./ErrorBarContext-D3fR4ZFu.js";import"./SetGraphicalItem-0nCAtPoo.js";import"./ActiveShapeUtils-CmmNMDeA.js";import"./useEffectiveDataKey-ir7EVmEx.js";import"./CartesianAxis-rA4WEJyA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-BoROPyqY.js";import"./uniqBy-BJr0CR7Q.js";import"./iteratee-CwULUXbM.js";import"./isArguments-yB-y1yaH.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

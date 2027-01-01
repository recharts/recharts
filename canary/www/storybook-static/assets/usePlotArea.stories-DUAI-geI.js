import{R as t}from"./iframe-szo8iWiu.js";import{E as a}from"./RechartsWrapper-Bln7Vcgn.js";import{R as p}from"./zIndexSlice-D68Rm5K2.js";import{C as n}from"./ComposedChart-DEz8nD_7.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DDpLnZSt.js";import{X as l}from"./XAxis-s9Z9qfBN.js";import{Y as h}from"./YAxis-BFLmruOn.js";import{L as c}from"./Legend-B3PV9YyV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C72q_1Pc.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cs9Hl2gg.js";import"./redux-toolkit.esm-0Wg9nWPZ.js";import"./index-BLRPsrqJ.js";import"./index-uo-cacWz.js";import"./viewport-CvRhHQ9Q.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DmwDcjxx.js";import"./index-CKCvb27o.js";import"./renderedTicksSlice-DudbI6FC.js";import"./index-BzNCdnFs.js";import"./fillDefinitions-GoLA9UzV.js";import"./CartesianChart-BIzRN9eB.js";import"./chartDataContext-4OXSMqPl.js";import"./CategoricalChart-CWnDII1r.js";import"./once-Cymp7K-m.js";import"./Layer-mIhGLQCx.js";import"./Curve-BkHAZoyA.js";import"./types-Do1RemAU.js";import"./step-Cd7zEN-7.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Dq5BJzTA.js";import"./useAnimationId-CZ1Z_3aC.js";import"./dataEntryStyles-C1melq9y.js";import"./Label-BA0ywvyG.js";import"./Text-BWtZ4f4D.js";import"./ZIndexLayer-CaX-YGj2.js";import"./ActivePoints-PIlvW8qG.js";import"./Dot-ZBH063rb.js";import"./Symbols-BKyFmiDy.js";import"./symbol-D7tdgNBf.js";import"./activeStyles-CYy_R9Kv.js";import"./ErrorBarContext-BH5aeO7R.js";import"./SetGraphicalItem-D0-qqwYx.js";import"./useIsDotOffScreen-2A9uD7Rw.js";import"./ActiveShapeUtils-CsvrZRDg.js";import"./useEffectiveDataKey-BsRSUtUh.js";import"./CartesianAxis-zIfqkTrz.js";import"./tags-1ets24TJ.js";import"./getTicks-D7VfjnId.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

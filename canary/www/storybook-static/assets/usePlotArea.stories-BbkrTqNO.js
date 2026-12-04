import{R as t}from"./iframe-BBzanN8k.js";import{x as a}from"./RechartsWrapper-C_udMZoZ.js";import{R as p}from"./zIndexSlice-cFjwfXIR.js";import{C as n}from"./ComposedChart-DzO5ujh0.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-C2Zs7pIx.js";import{X as l}from"./XAxis-BUQpBu7N.js";import{Y as h}from"./YAxis-BF4rxbeD.js";import{L as c}from"./Legend-CTPIvpWm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjTO9z8x.js";import"./get-cmkoey9f.js";import"./axisSelectors-B_MOE-tS.js";import"./redux-toolkit.esm-32Oiji43.js";import"./index-D3Y0r9RO.js";import"./index-DFtuFGXl.js";import"./polarAxisSelectors-CX9QeYXV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6T6vF5m.js";import"./index-BUuYb-bH.js";import"./index-B2v3fAFL.js";import"./renderedTicksSlice-dGF6_ia-.js";import"./index-Dn-6NWpA.js";import"./fillDefinitions-ClhUyiku.js";import"./CartesianChart-nYlki0S5.js";import"./chartDataContext-DjwOGjcx.js";import"./CategoricalChart-D8OmtX5O.js";import"./getRadiusAndStrokeWidthFromDot-BIUdEzCg.js";import"./Layer-B7gO5TWi.js";import"./Curve-CI4ygxm8.js";import"./types-B0qAzGw7.js";import"./step-gjW95bTc.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-2xUBhTuH.js";import"./dataEntryStyles-BoFniryL.js";import"./Label-CH3_4WLq.js";import"./Text-CbbPb3X-.js";import"./ZIndexLayer-BUkjx6-Q.js";import"./ActivePoints-CrfARb0n.js";import"./Dot-CKxThBzh.js";import"./activeStyles-DaO2yu8P.js";import"./useAnimationId-6CLyznB1.js";import"./Symbols-tyS_Dk10.js";import"./symbol-Ht3c4w6y.js";import"./ErrorBarContext-CzPaz9KF.js";import"./SetGraphicalItem-DQ-mLK82.js";import"./ActiveShapeUtils-CHUY6bj3.js";import"./useEffectiveDataKey-CjT_xaN8.js";import"./CartesianAxis-B6BN_L1j.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-XZ_SnrMA.js";import"./uniqBy-uLjImQA0.js";import"./iteratee-CFuCwZgc.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

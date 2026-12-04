import{R as t}from"./iframe-h794G4Sj.js";import{x as a}from"./RechartsWrapper-m6iQ7cUB.js";import{R as p}from"./zIndexSlice-fa8JD1c9.js";import{C as n}from"./ComposedChart-D7oSHoNP.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CE3hWgpI.js";import{X as l}from"./XAxis-B9e4GSpX.js";import{Y as h}from"./YAxis-Oaf1urWW.js";import{L as c}from"./Legend-DJBtnV0l.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De7ErHWO.js";import"./get-cmkoey9f.js";import"./axisSelectors-SSDbeytH.js";import"./redux-toolkit.esm-BFpNA_gk.js";import"./index-BZ0Ccd3G.js";import"./index-DBGzGKlO.js";import"./polarAxisSelectors-BMHHxtCy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqT7rVOj.js";import"./index-CUkUjyeS.js";import"./index-Q5WUkjul.js";import"./renderedTicksSlice-D373awOc.js";import"./index-DD1DHM3v.js";import"./fillDefinitions-C6k7Ztsx.js";import"./CartesianChart-TpkrowFj.js";import"./chartDataContext-DAXHxWmA.js";import"./CategoricalChart-Cl_ShRLp.js";import"./getRadiusAndStrokeWidthFromDot-PQYduJc7.js";import"./Layer-op-XsDsj.js";import"./Curve-C2yn6o_B.js";import"./types-DUcX0zXJ.js";import"./step-vZRgJBmN.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DJ8ZkwK1.js";import"./dataEntryStyles-D-UKgLz5.js";import"./Label-Cmvz8pQK.js";import"./Text-D1POLMSv.js";import"./ZIndexLayer-DZTbsFii.js";import"./ActivePoints-EndlbhNH.js";import"./Dot-l0LL_Usk.js";import"./activeStyles-D-M9lTY0.js";import"./useAnimationId-B8KuKJI3.js";import"./Symbols-D0gQs-bd.js";import"./symbol-BTcFaYQk.js";import"./ErrorBarContext-fL-metzF.js";import"./SetGraphicalItem-CKGXrCVU.js";import"./ActiveShapeUtils-iO6Nil77.js";import"./useEffectiveDataKey-DNsSTqkn.js";import"./CartesianAxis-DEns_wVK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-B5euwL7Q.js";import"./uniqBy-DwccZsX1.js";import"./iteratee-CouMBgJB.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

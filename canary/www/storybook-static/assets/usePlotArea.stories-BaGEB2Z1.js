import{R as t}from"./iframe-CFz3XxIi.js";import{x as a}from"./RechartsWrapper-uxOT7Fu9.js";import{R as p}from"./zIndexSlice-DcOdJCFF.js";import{C as n}from"./ComposedChart-DO9J_7b4.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-flMhfv3_.js";import{X as l}from"./XAxis-DKhWbPq2.js";import{Y as h}from"./YAxis-C9Fqw8X3.js";import{L as c}from"./Legend-DbH0k0QU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DignaPzi.js";import"./get-cmkoey9f.js";import"./axisSelectors-DvDNH-p_.js";import"./redux-toolkit.esm-Xi5HZpkf.js";import"./index-mgJbNfuc.js";import"./index-BnbZfij5.js";import"./polarAxisSelectors-DhGKSWJp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dyg3k455.js";import"./index-C3v2LBYD.js";import"./index-DmWqShtL.js";import"./renderedTicksSlice-DGtTVD_8.js";import"./index-F4vUHq70.js";import"./fillDefinitions-BqeGUzQu.js";import"./CartesianChart-D6U18emK.js";import"./chartDataContext-C8jA4_nw.js";import"./CategoricalChart-DfHUms9A.js";import"./getRadiusAndStrokeWidthFromDot-D1VdBoYM.js";import"./Layer-DX2_EdRe.js";import"./Curve-CLn2ebgz.js";import"./types-B9Aji4Dh.js";import"./step-9iU2A5CZ.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CMVkx_ne.js";import"./dataEntryStyles-nQT_r8ZF.js";import"./Label-DNX4UgvP.js";import"./Text-Cy2aVMR_.js";import"./ZIndexLayer-S5FQWUTI.js";import"./ActivePoints-a5sFZbQW.js";import"./Dot-gxUASLNJ.js";import"./activeStyles-e3AZqyGv.js";import"./useAnimationId-b8Uq6vh3.js";import"./Symbols-CQc3xfHC.js";import"./symbol-CPLY1qtz.js";import"./ErrorBarContext-LaCUNn72.js";import"./SetGraphicalItem-Dxapk-En.js";import"./ActiveShapeUtils-Cj3Kf7Nl.js";import"./useEffectiveDataKey-Ds7Kq1Ok.js";import"./CartesianAxis-BpdNZYSI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-Cd_U0SKp.js";import"./uniqBy-c2fIummw.js";import"./iteratee-EuBtGVgq.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

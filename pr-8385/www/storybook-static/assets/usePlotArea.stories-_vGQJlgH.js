import{R as t}from"./iframe-ssB97VFy.js";import{z as a}from"./RechartsWrapper-qpoBbeFm.js";import{R as p}from"./zIndexSlice-BkO4yXRr.js";import{C as n}from"./ComposedChart-dXAu67fD.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-0ThHo4IP.js";import{X as l}from"./XAxis-DXICTPjs.js";import{Y as h}from"./YAxis-pi51liIP.js";import{L as c}from"./Legend-rcihW9h6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcB6GwQ6.js";import"./get-cmkoey9f.js";import"./axisSelectors-B0pxib0x.js";import"./redux-toolkit.esm-Ds3ReRGE.js";import"./index-Bsi0CGWt.js";import"./index-Gd4s83dS.js";import"./polarAxisSelectors-yumvlOGB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CLxxagxu.js";import"./index-CW4bITkp.js";import"./index-D7LyjAzI.js";import"./renderedTicksSlice-BWDMZWGR.js";import"./index-B0XWVeAJ.js";import"./fillDefinitions-CH-m7UPh.js";import"./CartesianChart-DS-UIAog.js";import"./chartDataContext-C04wYlJL.js";import"./CategoricalChart-Dh8e4vAZ.js";import"./getRadiusAndStrokeWidthFromDot-m3CWnTkh.js";import"./Layer-D_lzSiMM.js";import"./Curve-DXB4rF10.js";import"./types-z0NGm46m.js";import"./step-C-eDu2Lk.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C-dun3rJ.js";import"./dataEntryStyles-CVmW7y1P.js";import"./Label-qRv1ypnL.js";import"./Text-E0iqMDcP.js";import"./ZIndexLayer-BuQWJSVb.js";import"./ActivePoints-BFhNfsRA.js";import"./Dot-C26fYuiT.js";import"./activeStyles-QTzZtqU-.js";import"./useAnimationId-70lPX6YO.js";import"./Symbols-D_2zklx5.js";import"./symbol-CQ1aJk3H.js";import"./ErrorBarContext-DKewM9a9.js";import"./SetGraphicalItem-81L1GKna.js";import"./ActiveShapeUtils-7rjTbeaE.js";import"./useEffectiveDataKey-BoqzQC4u.js";import"./CartesianAxis-GzhIEFj6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-Dkmna_kS.js";import"./uniqBy-p6M3qZpq.js";import"./iteratee-CbgUdRWp.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

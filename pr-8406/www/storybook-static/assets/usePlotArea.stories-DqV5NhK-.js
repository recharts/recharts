import{R as t}from"./iframe-CKzpIcaA.js";import{x as a}from"./RechartsWrapper-Bta207QB.js";import{R as p}from"./zIndexSlice-BFFvrBEM.js";import{C as n}from"./ComposedChart-CpbhPNgD.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-C1puzY8A.js";import{X as l}from"./XAxis-CM15sz2l.js";import{Y as h}from"./YAxis-Q81Vk6Q4.js";import{L as c}from"./Legend-DQOeWmxe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C80Vs8Qx.js";import"./get-cmkoey9f.js";import"./axisSelectors-4uuCgAHd.js";import"./redux-toolkit.esm-BteBST18.js";import"./index-BZHCDgPF.js";import"./index-C6IfummJ.js";import"./polarAxisSelectors-D2dMCdvi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B9zk4HP5.js";import"./index-c2HGr-uU.js";import"./index-DSrXLYXD.js";import"./renderedTicksSlice-C4Kq3qDt.js";import"./index-SnkriB8B.js";import"./fillDefinitions-DfGtLTtT.js";import"./CartesianChart-CVyQCBLw.js";import"./chartDataContext-B6E4yQd8.js";import"./CategoricalChart-Ccv8h0HF.js";import"./getRadiusAndStrokeWidthFromDot-DtvhZ3gq.js";import"./Layer-BrjAzaMC.js";import"./Curve-BXsRFBMP.js";import"./types-Du8LyIVi.js";import"./step-AkxXsWGC.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DnGGN54g.js";import"./dataEntryStyles-CnrOLu9_.js";import"./Label-jDe5xnIx.js";import"./Text-FNxvR9n-.js";import"./ZIndexLayer-xJ_rTZjk.js";import"./ActivePoints-Cu7yE7ke.js";import"./Dot-8YBRLO2M.js";import"./activeStyles-Dd1FTbNU.js";import"./useAnimationId-CSsyanRF.js";import"./Symbols-urKgSk_C.js";import"./symbol-B1_mjVY4.js";import"./ErrorBarContext-DTPM2tkl.js";import"./SetGraphicalItem-CxHAAqFH.js";import"./ActiveShapeUtils-CzjgSYrX.js";import"./useEffectiveDataKey-opxeNu_m.js";import"./CartesianAxis-2qrL6_3C.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-CWleXd-1.js";import"./uniqBy-Djmc-4Kz.js";import"./iteratee-BZtvES_T.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

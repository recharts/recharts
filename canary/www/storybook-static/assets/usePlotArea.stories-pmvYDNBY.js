import{R as t}from"./iframe-E7CPHPzi.js";import{z as a}from"./RechartsWrapper-BfPIHLsp.js";import{R as p}from"./zIndexSlice-D33mr6wa.js";import{C as n}from"./ComposedChart-CG7IGXQ9.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-O4hZxI4X.js";import{X as l}from"./XAxis-CW0sap9A.js";import{Y as h}from"./YAxis-DKjcMIYt.js";import{L as c}from"./Legend-DflQlOSV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BY-4rdQu.js";import"./get-cmkoey9f.js";import"./axisSelectors-kh6NpiQf.js";import"./redux-toolkit.esm-BsKrRe0Y.js";import"./index-Mc2R2vQ0.js";import"./index-eSHdMtDd.js";import"./polarAxisSelectors-ba8MXh5w.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B00-9rTI.js";import"./index-Ersdtiir.js";import"./index-DaT_dwJ0.js";import"./renderedTicksSlice-BN7yMAMp.js";import"./index-C8AzqKgz.js";import"./fillDefinitions-CySmHl0X.js";import"./CartesianChart-CmJms_m0.js";import"./chartDataContext-DJQsZZKn.js";import"./CategoricalChart-g-v2f5xc.js";import"./getRadiusAndStrokeWidthFromDot-Du4RR4LM.js";import"./Layer-DRsF9OJ4.js";import"./Curve-CMAibyOv.js";import"./types-Bh_xuzQz.js";import"./step-CFTWbcat.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Dl6s3NgS.js";import"./dataEntryStyles-Bks_dNSd.js";import"./Label-I0u_bH3p.js";import"./Text-CQn60lMg.js";import"./ZIndexLayer-B_A6_mzS.js";import"./ActivePoints-AMdvzbFA.js";import"./Dot-sGn3uIcA.js";import"./activeStyles-CqqOrfUT.js";import"./useAnimationId-Cd8whVDW.js";import"./Symbols-BoHi-78h.js";import"./symbol-Dj-f3OIN.js";import"./ErrorBarContext-D1OkKx2v.js";import"./SetGraphicalItem-vhEhcK7R.js";import"./ActiveShapeUtils-DpnAluFx.js";import"./useEffectiveDataKey-Bz9DT4DO.js";import"./CartesianAxis-DLDVjEHT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-iFaijQw0.js";import"./uniqBy-CkYi8waI.js";import"./iteratee-G8MuyFOC.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

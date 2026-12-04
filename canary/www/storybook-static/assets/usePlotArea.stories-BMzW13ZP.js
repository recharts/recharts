import{R as t}from"./iframe-NKnUPUei.js";import{x as a}from"./RechartsWrapper-WeGSjJiF.js";import{R as p}from"./zIndexSlice-CFgbRenr.js";import{C as n}from"./ComposedChart-CEgmjhfI.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CpjdRNTt.js";import{X as l}from"./XAxis-DFFXpHoI.js";import{Y as h}from"./YAxis-CRt90hVp.js";import{L as c}from"./Legend-Dr22Jsf0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yG2RjKoG.js";import"./get-cmkoey9f.js";import"./axisSelectors-LxwumFks.js";import"./redux-toolkit.esm-D0ITJJb9.js";import"./index-Not4Abyi.js";import"./index-CEwmploh.js";import"./polarAxisSelectors-CRge828i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DaR7Rb5F.js";import"./index-D_xqp8B4.js";import"./index-SY6KJH1m.js";import"./renderedTicksSlice-E-dgeeDz.js";import"./index-DTp8Topf.js";import"./fillDefinitions-oBmelg2O.js";import"./CartesianChart-NOMh5sqo.js";import"./chartDataContext-BwuLtir5.js";import"./CategoricalChart-BMG1Gq4M.js";import"./getRadiusAndStrokeWidthFromDot-Dr-gv2pD.js";import"./Layer-ByHTmY5Q.js";import"./Curve-Sh99PMRJ.js";import"./types-DAW8AK5r.js";import"./step-BDo-kAv5.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Gw5ZNRN4.js";import"./dataEntryStyles-B8NdqU6F.js";import"./Label-BGsqUgGl.js";import"./Text-D_40tThc.js";import"./ZIndexLayer-Dx5WCXAd.js";import"./ActivePoints-BXyFBEy5.js";import"./Dot-BWhB1Xvb.js";import"./activeStyles-CHRfBdNS.js";import"./useAnimationId-DKBDZfNH.js";import"./Symbols-q9bCfGpr.js";import"./symbol-CzU7xSv4.js";import"./ErrorBarContext-D4_J8GdK.js";import"./SetGraphicalItem-hmfhjggS.js";import"./ActiveShapeUtils-DUSqC2Kv.js";import"./useEffectiveDataKey-C_nRlWvt.js";import"./CartesianAxis-CqFAjo5M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-iSfAuSky.js";import"./uniqBy-B5Qnk7G3.js";import"./iteratee-nVI-GBhP.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

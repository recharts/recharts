import{R as t}from"./iframe-CNrhsO2T.js";import{x as a}from"./RechartsWrapper-ClkWiEmB.js";import{R as p}from"./zIndexSlice-D9alHz-i.js";import{C as n}from"./ComposedChart-BgsD6GDd.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-TJQXhzst.js";import{X as l}from"./XAxis-C7_mXuC0.js";import{Y as h}from"./YAxis-DP4ta60F.js";import{L as c}from"./Legend-D7MFEBm2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DkRACRiV.js";import"./get-cmkoey9f.js";import"./axisSelectors-DI4eA2Ot.js";import"./redux-toolkit.esm-jqwNFPNw.js";import"./index-Sp6KAnsm.js";import"./index-EG9LbxHx.js";import"./polarAxisSelectors-B12R_Uc-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CntMDjt9.js";import"./index-D0rytVzf.js";import"./index-CNzijC94.js";import"./renderedTicksSlice-DvRmAOkW.js";import"./index-Dbp3ZrDh.js";import"./fillDefinitions-_XIEt2CN.js";import"./CartesianChart-itH3bahS.js";import"./chartDataContext-C41Uu4Kb.js";import"./CategoricalChart-DdKjBIHk.js";import"./getRadiusAndStrokeWidthFromDot-2RPsx84-.js";import"./Layer-CsoxoaJs.js";import"./Curve-BPzHhOMf.js";import"./types-DMhm0X2H.js";import"./step-COyYUWLk.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DE6jPKHF.js";import"./dataEntryStyles-jm3RV3pE.js";import"./Label-BSEreKQU.js";import"./Text-DlGwU-br.js";import"./ZIndexLayer-BFXI4C0l.js";import"./ActivePoints-BzcTa25D.js";import"./Dot-CSCMSd6s.js";import"./activeStyles-Bp-h9qPG.js";import"./useAnimationId-CcY7vPNp.js";import"./Symbols-CohMCYZS.js";import"./symbol-Cd9_TCBB.js";import"./ErrorBarContext-D-dxmawj.js";import"./SetGraphicalItem-BFHC0F5T.js";import"./ActiveShapeUtils-CThu-h82.js";import"./useEffectiveDataKey-9xHBCpMc.js";import"./CartesianAxis-BvOVUgw2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-BcUIpd47.js";import"./uniqBy-BLjtB2Mp.js";import"./iteratee-DTYttQM2.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

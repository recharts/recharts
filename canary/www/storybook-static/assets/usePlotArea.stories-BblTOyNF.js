import{R as t}from"./iframe-CVQ9eNqF.js";import{E as a}from"./RechartsWrapper-Kw_HxguG.js";import{R as p}from"./zIndexSlice-DSqj9G_1.js";import{C as n}from"./ComposedChart-CXEtKfug.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BoIDaYXS.js";import{X as l}from"./XAxis-BrFzHzDZ.js";import{Y as h}from"./YAxis-BkrkIosi.js";import{L as c}from"./Legend-B_XQLdgJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-m0dFQ-Jg.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DEShhqrd.js";import"./redux-toolkit.esm-D4P5sVck.js";import"./index-u_FAiMHJ.js";import"./index-CVRp6iGI.js";import"./viewport-CLAz-p7X.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DejrbJZI.js";import"./index-Cgz4q_KN.js";import"./renderedTicksSlice-B9uP2AGR.js";import"./index--WlNkyyn.js";import"./fillDefinitions-DHAcs43A.js";import"./CartesianChart-CBH5RD6w.js";import"./chartDataContext-apoSiHOY.js";import"./CategoricalChart-bksRM-dT.js";import"./once-Cymp7K-m.js";import"./Layer-DRGGMU5M.js";import"./Curve-D3Ym5piR.js";import"./types-CjJoEMRK.js";import"./step-DSRgrht1.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-kln_kgbv.js";import"./useAnimationId-EJzR5yif.js";import"./dataEntryStyles-C65CH74q.js";import"./Label-Y_aN1eMW.js";import"./Text-Dj-idpOS.js";import"./ZIndexLayer-BpXyru2J.js";import"./ActivePoints-BSDHrcgJ.js";import"./Dot-D73dhZhF.js";import"./Symbols-D8pDp4Yt.js";import"./symbol-BuwMa2U2.js";import"./activeStyles-D3znnRTx.js";import"./ErrorBarContext-gUc8tj5N.js";import"./SetGraphicalItem-DG-TPVMb.js";import"./useIsDotOffScreen-C45ifKhl.js";import"./ActiveShapeUtils-CS6tiI2R.js";import"./useEffectiveDataKey-C9nsfAbf.js";import"./CartesianAxis-Bp1iOHkL.js";import"./tags-1ets24TJ.js";import"./getTicks-Cqf3jOJA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

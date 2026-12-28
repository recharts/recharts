import{R as t}from"./iframe-DF1Q3x1o.js";import{E as a}from"./RechartsWrapper-CjlYmymF.js";import{R as p}from"./zIndexSlice-oiyVUOqB.js";import{C as n}from"./ComposedChart-wkRvUEpp.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-eUTi_iWF.js";import{X as l}from"./XAxis-CvupyN7D.js";import{Y as h}from"./YAxis-DzvfisEN.js";import{L as c}from"./Legend-cm3wF78P.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpJgX_s3.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BU7H0wBM.js";import"./redux-toolkit.esm-CxbCpZ-b.js";import"./index-B5MtOvdU.js";import"./index-BhSfkske.js";import"./viewport-BgcJCGYP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-bbrzqV2B.js";import"./index-B9CVoIY6.js";import"./renderedTicksSlice-CDknNQz1.js";import"./index-GInvtDBq.js";import"./fillDefinitions-uUVGEANC.js";import"./CartesianChart-CO6yCT0y.js";import"./chartDataContext-DTdOGR52.js";import"./CategoricalChart-vjj6AyY0.js";import"./once-Cymp7K-m.js";import"./Layer-C4Z2nVZV.js";import"./Curve-DaNfDEha.js";import"./types-6GWKGlZC.js";import"./step-DgmXuU0c.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DQcHpee-.js";import"./useAnimationId-Bjj330Zu.js";import"./dataEntryStyles-DQXv0YSL.js";import"./Label-DxcElzn6.js";import"./Text-Xz3CCXFI.js";import"./ZIndexLayer-CY40Bt-a.js";import"./ActivePoints-KBh4XfmM.js";import"./Dot-DSLiZRAs.js";import"./Symbols-CktCFtrr.js";import"./symbol-Cx-i_9Mk.js";import"./activeStyles-DLqIXYEE.js";import"./ErrorBarContext-BDYUl74x.js";import"./SetGraphicalItem-_xBhUG73.js";import"./useIsDotOffScreen-9007JDra.js";import"./ActiveShapeUtils-BLP-dgyN.js";import"./useEffectiveDataKey-CCbA0fo_.js";import"./CartesianAxis-Bl6Ermxa.js";import"./tags-1ets24TJ.js";import"./getTicks-Ckga1Uux.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

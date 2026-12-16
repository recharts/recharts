import{R as t}from"./iframe-Dh31czs8.js";import{x as a}from"./RechartsWrapper-B7jW5hXy.js";import{R as p}from"./zIndexSlice-Cncxirpu.js";import{C as n}from"./ComposedChart-ByI8FoUn.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CZBysvlP.js";import{X as l}from"./XAxis-Bu-qcOnH.js";import{Y as h}from"./YAxis-EmLBgojS.js";import{L as c}from"./Legend-Bx5q9u-J.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DabeLJm-.js";import"./get-DkFe6FfX.js";import"./axisSelectors-KGL8TKmb.js";import"./redux-toolkit.esm-BB3xRarx.js";import"./index-CplniUvY.js";import"./index-DzbU_CvF.js";import"./polarAxisSelectors-CN0275ul.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BIPD9fTz.js";import"./index-ChT2v5CH.js";import"./renderedTicksSlice-BNvHqc5t.js";import"./index-BbI1azRp.js";import"./fillDefinitions-DHsapmJA.js";import"./CartesianChart-C-0VPOer.js";import"./chartDataContext-Cn0eG48r.js";import"./CategoricalChart-DxrIpqTy.js";import"./getRadiusAndStrokeWidthFromDot-Bf_pkTpz.js";import"./Layer-ufzuMGC1.js";import"./Curve-bJ1Cb21y.js";import"./types-CKkI1pIs.js";import"./step-Dief_dok.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D5jRYJXP.js";import"./dataEntryStyles-B0FAQ_6T.js";import"./Label-BxCevU4H.js";import"./Text-B7lon_CR.js";import"./ZIndexLayer-D7FFSK8c.js";import"./ActivePoints-1zYPoINY.js";import"./Dot-NvPG_dBh.js";import"./activeStyles-CNrFOlax.js";import"./Symbols-CS4MaQsC.js";import"./symbol-5d2e4tlr.js";import"./ErrorBarContext-3VJB-m44.js";import"./SetGraphicalItem-CEqfDZOn.js";import"./ActiveShapeUtils-CEM184kn.js";import"./useEffectiveDataKey-Djl12xpd.js";import"./CartesianAxis-CKf4bBIo.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};

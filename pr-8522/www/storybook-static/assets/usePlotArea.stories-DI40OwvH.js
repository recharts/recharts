import{R as t}from"./iframe-DRuz_5S9.js";import{z as a}from"./RechartsWrapper-CvGkyvNe.js";import{R as p}from"./zIndexSlice-dPMxxS1t.js";import{C as n}from"./ComposedChart-BbSUf2Wa.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-urH9HDxx.js";import{X as l}from"./XAxis-gFCKt50V.js";import{Y as h}from"./YAxis-BSAQobIq.js";import{L as c}from"./Legend-B-cVfygA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-xDAHL3jj.js";import"./get-DleaNqK5.js";import"./axisSelectors-Dt0NtEf0.js";import"./redux-toolkit.esm-BkM-bOb2.js";import"./index-CxPkNwVz.js";import"./index-De1PvpIC.js";import"./polarAxisSelectors-Bw8zJN1K.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BOEHTcbr.js";import"./index-CDtxZTSZ.js";import"./renderedTicksSlice-ChmoNzFm.js";import"./index-ctwz3gwJ.js";import"./fillDefinitions-CnuP0PEQ.js";import"./CartesianChart-D8N7E1XM.js";import"./chartDataContext-GsEvk2HS.js";import"./CategoricalChart-BlJx2F54.js";import"./getRadiusAndStrokeWidthFromDot-DnMJYhoh.js";import"./Layer-CYi9sFM7.js";import"./Curve-BuLzAeYd.js";import"./types-CajgEyaw.js";import"./step-Bo2otsNG.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CWRrR48j.js";import"./useAnimationId-BeMjifZq.js";import"./dataEntryStyles-9h_1dXgi.js";import"./Label-kDaP_Pfl.js";import"./Text-C8yi2szj.js";import"./ZIndexLayer-Dt-YqAKY.js";import"./ActivePoints-C7_LwjGO.js";import"./Dot-D03HGerh.js";import"./activeStyles-H_14sjyL.js";import"./Symbols-TGSzKlhH.js";import"./symbol-CNG2ND4P.js";import"./ErrorBarContext-Br-96Tu7.js";import"./SetGraphicalItem-BRB9m572.js";import"./ActiveShapeUtils-BLcCV2LG.js";import"./useEffectiveDataKey-B7tFCXf_.js";import"./CartesianAxis-CaZTr-Ro.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

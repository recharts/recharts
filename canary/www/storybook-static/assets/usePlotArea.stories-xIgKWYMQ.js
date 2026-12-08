import{R as t}from"./iframe-CvifQDQa.js";import{z as a}from"./RechartsWrapper-BsWbf1kN.js";import{R as p}from"./zIndexSlice-74eU9NoM.js";import{C as n}from"./ComposedChart-B05SXfSm.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-OgwabYku.js";import{X as l}from"./XAxis-oUSHurYG.js";import{Y as h}from"./YAxis-CJaX5UL8.js";import{L as c}from"./Legend-BfuenMjq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DvPHE4d3.js";import"./get-DleaNqK5.js";import"./axisSelectors-DIsV9_Vo.js";import"./redux-toolkit.esm-E3yut_6-.js";import"./index-CMpQ1vlw.js";import"./index-CrPCct7N.js";import"./polarAxisSelectors-sRSZFFXk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dp9n7DnG.js";import"./index-CB9zcqbk.js";import"./renderedTicksSlice-BfJFkb10.js";import"./index-BaZE-q13.js";import"./fillDefinitions-DYDI8_8a.js";import"./CartesianChart-BS1sWc5K.js";import"./chartDataContext-D61CwNQ4.js";import"./CategoricalChart-nDgxYejw.js";import"./getRadiusAndStrokeWidthFromDot-DOR7qPOM.js";import"./Layer-C6rakRxB.js";import"./Curve-BEPOSM9I.js";import"./types-BDNY6RKp.js";import"./step-CebboFBM.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-wbIrS5Yx.js";import"./useAnimationId-BBxDrCxb.js";import"./dataEntryStyles-CxuIHReC.js";import"./Label-BF_MPhc4.js";import"./Text-g59fmG5K.js";import"./ZIndexLayer-B5w1Wv10.js";import"./ActivePoints-K1d_AK54.js";import"./Dot-DAQ6mSBh.js";import"./activeStyles-DGNWfWbg.js";import"./Symbols-CulKfJwl.js";import"./symbol-DmU1Aifd.js";import"./ErrorBarContext-DdNKW845.js";import"./SetGraphicalItem-DAg0iXRd.js";import"./ActiveShapeUtils-CloLlVOZ.js";import"./useEffectiveDataKey-Bgmku48_.js";import"./CartesianAxis-D0RV0HdP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

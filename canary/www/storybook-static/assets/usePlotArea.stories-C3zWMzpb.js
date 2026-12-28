import{R as t}from"./iframe-ClyQm9Hu.js";import{E as a}from"./RechartsWrapper-CVhhxEIN.js";import{R as p}from"./zIndexSlice-DfMt2igK.js";import{C as n}from"./ComposedChart-h5XJDKgC.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CiEaHWwI.js";import{X as l}from"./XAxis-CcNUqOS1.js";import{Y as h}from"./YAxis-PLDxn9zD.js";import{L as c}from"./Legend-CRECyDwl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqTDTo8A.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C0NxymxZ.js";import"./redux-toolkit.esm-BDSKMnq2.js";import"./index-ByqZ55B0.js";import"./index-Bw5DXC3t.js";import"./viewport-Cp0ZMX8L.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B9bcNGbV.js";import"./index-CXDEXI04.js";import"./renderedTicksSlice-BhSs45Tq.js";import"./index-BHm9qUTC.js";import"./fillDefinitions-gafHASAo.js";import"./CartesianChart-C3GQvk7t.js";import"./chartDataContext-y8d7QWeX.js";import"./CategoricalChart-CC4LMy0J.js";import"./once-Cymp7K-m.js";import"./Layer-D7GVbr9D.js";import"./Curve-ByziDCal.js";import"./types-ByTpv0Jb.js";import"./step-ZotAKcbz.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-FGvZ-4oc.js";import"./useAnimationId-DaUvde8G.js";import"./dataEntryStyles-DUUF-nm_.js";import"./Label-D7MPh_ik.js";import"./Text-C5UDGpkm.js";import"./ZIndexLayer-D0kHSiPg.js";import"./ActivePoints-C4njEWkr.js";import"./Dot-yIDEaPPc.js";import"./Symbols-CvgHV1LI.js";import"./symbol-DLI50iZF.js";import"./activeStyles-9-E35Z25.js";import"./ErrorBarContext-AJCq8Esr.js";import"./SetGraphicalItem-hqFUDFlp.js";import"./useIsDotOffScreen-DpsdSj2f.js";import"./ActiveShapeUtils-CN0HfzSN.js";import"./useEffectiveDataKey-Dz00ls3k.js";import"./CartesianAxis-C85-U-RL.js";import"./tags-1ets24TJ.js";import"./getTicks-BJ3-elpJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

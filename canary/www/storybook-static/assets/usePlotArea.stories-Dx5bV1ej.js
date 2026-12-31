import{R as t}from"./iframe-BEdxeNR1.js";import{E as a}from"./RechartsWrapper-DR57Yk_3.js";import{R as p}from"./zIndexSlice-DDBiKURv.js";import{C as n}from"./ComposedChart-CbSfXqFa.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CH0AyEyb.js";import{X as l}from"./XAxis-CMBJ_Rr0.js";import{Y as h}from"./YAxis-D8yzzd67.js";import{L as c}from"./Legend-7ij96hPt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BrVt4X75.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Ci9sTi73.js";import"./redux-toolkit.esm-D5pCEbRs.js";import"./index-M06gAv5l.js";import"./index-DpFcUOED.js";import"./viewport-DqPyAe7s.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-oAbr_vBu.js";import"./index-SRuVGOI3.js";import"./renderedTicksSlice-BA0vKjuw.js";import"./index-DQdpgzOH.js";import"./fillDefinitions-CWfDHveR.js";import"./CartesianChart-BdEAOGBW.js";import"./chartDataContext-Ce7je4LC.js";import"./CategoricalChart-B2vMotsb.js";import"./once-Cymp7K-m.js";import"./Layer-D5dMoPtW.js";import"./Curve-BHWTN6F7.js";import"./types-B8fVb1M9.js";import"./step-DnYL7yKj.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-D5UhrL8B.js";import"./useAnimationId-DEI1ZO7S.js";import"./dataEntryStyles-CIdvnNu_.js";import"./Label-xLdHe4lB.js";import"./Text-CySIQFSI.js";import"./ZIndexLayer-D5lpyzTQ.js";import"./ActivePoints-DfOgw5VZ.js";import"./Dot-De6QmpoJ.js";import"./Symbols-0a7M70NZ.js";import"./symbol-Ctk7xwyJ.js";import"./activeStyles-D7tzppYN.js";import"./ErrorBarContext-BSA4S9L7.js";import"./SetGraphicalItem-CIKMZn6-.js";import"./useIsDotOffScreen-Dvqy5dX2.js";import"./ActiveShapeUtils-CyploL3g.js";import"./useEffectiveDataKey-Bg29oSM3.js";import"./CartesianAxis-CvYSAEkL.js";import"./tags-1ets24TJ.js";import"./getTicks-B2b4qqIR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

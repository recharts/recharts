import{R as r}from"./iframe-_619MQoL.js";import{q as a,R as n}from"./zIndexSlice-0Wgro5qm.js";import{C as p}from"./ComposedChart-Bmt51NRJ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as g}from"./Line-CcdUgLOO.js";import{X as d}from"./XAxis-CUDSmxNw.js";import{Y as h}from"./YAxis-FKTFlUWU.js";import{L as c}from"./Legend-U-aVdTEM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-d_X6_hOS.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-C0COx4mJ.js";import"./index-CRr2AWtG.js";import"./index-DgKbgq-F.js";import"./RechartsWrapper-Czj-l0AI.js";import"./axisSelectors-T_MXp4xV.js";import"./polarAxisSelectors-B4N0xF4m.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DIPt0DqW.js";import"./index-Iy36wSVR.js";import"./renderedTicksSlice-CegbXE81.js";import"./index-Dfy78OoQ.js";import"./fillDefinitions-B74qvHkU.js";import"./CartesianChart-uqYxk8Pd.js";import"./chartDataContext-D-stDyLw.js";import"./CategoricalChart-COzx3kDq.js";import"./getRadiusAndStrokeWidthFromDot-BOpZo2ZK.js";import"./Layer-Bc6a_8zS.js";import"./Curve-DPEHt6iV.js";import"./types-CbiWO33b.js";import"./step-B6l83ptZ.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DJ0-TxPX.js";import"./useAnimationId-dODg-PgW.js";import"./dataEntryStyles-BEXId1m3.js";import"./Label-DTsnTEZW.js";import"./Text-YG_kA-y7.js";import"./ZIndexLayer-Vo5Vbenn.js";import"./ActivePoints-B6yR98F2.js";import"./Dot-CKFDT33f.js";import"./activeStyles-f1P4Co38.js";import"./Symbols-D4nr887C.js";import"./symbol-C9Ml5zjg.js";import"./ErrorBarContext-CkEQFzha.js";import"./SetGraphicalItem-wFzLArLf.js";import"./ActiveShapeUtils-3dmcFZ10.js";import"./useEffectiveDataKey-lK0_sfzh.js";import"./CartesianAxis-DgHzegCx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const hr={title:"API/hooks/useMargin",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `useMargin` hook to read chart margin in a responsive container."}}}},t={name:"useMargin",render:o=>r.createElement(n,{width:o.width,height:o.height},r.createElement(p,{data:s,margin:o.margin},r.createElement(g,{dataKey:"pv"}),r.createElement(d,{dataKey:"name"}),r.createElement(h,null),r.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},cr=["UseMargin"];var e,i,m;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  name: 'useMargin',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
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
    }
  }
}`,...(m=(i=t.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{t as UseMargin,cr as __namedExportsOrder,hr as default};

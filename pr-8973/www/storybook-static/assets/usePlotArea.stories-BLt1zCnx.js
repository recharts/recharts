import{R as t}from"./iframe-CPvxloKG.js";import{E as a}from"./RechartsWrapper-DxZ6nUDc.js";import{R as p}from"./zIndexSlice-ByjB8jSj.js";import{C as n}from"./ComposedChart-Ch7c-5L2.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Cx_oNRMh.js";import{X as l}from"./XAxis-Bu78uszS.js";import{Y as h}from"./YAxis-B7pXQHo9.js";import{L as c}from"./Legend-Z5YZ2q_h.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CX--t6wj.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BpgMU7gT.js";import"./redux-toolkit.esm-BPfGM0UO.js";import"./index-BMBjg64P.js";import"./index-CcGUBG9N.js";import"./viewport-u_s62_-G.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Cy3yz5-h.js";import"./index-WCO87muc.js";import"./renderedTicksSlice-DG4Ub93x.js";import"./index-1BijX_WV.js";import"./fillDefinitions-upGl5Hwb.js";import"./CartesianChart-Cj66w-MQ.js";import"./chartDataContext-DSwiNLHn.js";import"./CategoricalChart-XY4ZGoR7.js";import"./once-Cymp7K-m.js";import"./Layer-D7t6myoG.js";import"./Curve-C6eu-7xN.js";import"./types-BoNRr0Gt.js";import"./step-CCM410MA.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Jgzp-3W-.js";import"./useAnimationId-lwBtZNzD.js";import"./dataEntryStyles-CElVtopo.js";import"./Label-DX_dgRrz.js";import"./Text-CO5K6Qk9.js";import"./ZIndexLayer-DKLpy8s2.js";import"./ActivePoints-CMj5sExT.js";import"./Dot-BjdluiIL.js";import"./Symbols-CfddKfo7.js";import"./symbol-9H2w6PeS.js";import"./activeStyles-DMMPTXcZ.js";import"./ErrorBarContext-MrE16R4a.js";import"./SetGraphicalItem-9U5XtdQh.js";import"./useIsDotOffScreen-C2IjsVvz.js";import"./ActiveShapeUtils-DJTGawMb.js";import"./useEffectiveDataKey-BNZdDgw1.js";import"./CartesianAxis-C9jEP-ZJ.js";import"./tags-1ets24TJ.js";import"./getTicks-CyXwXNac.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

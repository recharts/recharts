import{R as t}from"./iframe-BgDnY-4U.js";import{E as a}from"./RechartsWrapper-r32EpNI5.js";import{R as p}from"./zIndexSlice-CNsB_bQ2.js";import{C as n}from"./ComposedChart-BvGR_CTa.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-C9Zmx_up.js";import{X as l}from"./XAxis-vdbyRxt7.js";import{Y as h}from"./YAxis-CzvmV4u_.js";import{L as c}from"./Legend-CSKnVSCR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bt_rqRNe.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CiBQHqH8.js";import"./redux-toolkit.esm-DSTn5yfj.js";import"./index-BFblmrJA.js";import"./index-dTGWfDUg.js";import"./polarAxisSelectors-Dgvd0dNr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B0S4dPM4.js";import"./index-y4Ce3nEj.js";import"./renderedTicksSlice-CChtkaNs.js";import"./index-DjowfuhF.js";import"./fillDefinitions-CqJfMZvl.js";import"./CartesianChart-CIyMvx6g.js";import"./chartDataContext-BRD_E9V8.js";import"./CategoricalChart-C9ZTB9uw.js";import"./once-Cymp7K-m.js";import"./Layer-Cj0A-cyg.js";import"./Curve-BwY0ZgYu.js";import"./types-CeR6UTdP.js";import"./step-BU7VNdpq.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BnHfTbqA.js";import"./useAnimationId-DB0L03wD.js";import"./dataEntryStyles-U993qWWt.js";import"./Label-BXw6EKy4.js";import"./Text-B7azt9FA.js";import"./ZIndexLayer-CAwjoRZG.js";import"./ActivePoints-Y03UFPrP.js";import"./Dot-DkcVRHFF.js";import"./Symbols-BrPUXjhl.js";import"./symbol-CIUdBiAE.js";import"./activeStyles-J62vMZ_Z.js";import"./ErrorBarContext-D0ka25g1.js";import"./SetGraphicalItem-eJ-0L7eC.js";import"./useIsDotOffScreen-BsbrqgCu.js";import"./ActiveShapeUtils-DMOAQp0g.js";import"./useEffectiveDataKey-BQeHO61N.js";import"./CartesianAxis-Da0r4sSG.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};

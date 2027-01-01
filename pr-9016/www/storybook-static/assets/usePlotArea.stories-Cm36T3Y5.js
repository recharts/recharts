import{R as t}from"./iframe-DEAd6Wo0.js";import{E as a}from"./RechartsWrapper-BoWrl-ut.js";import{R as p}from"./zIndexSlice-iGnUsY3n.js";import{C as n}from"./ComposedChart-DnQcXeHu.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CZ1h6_xD.js";import{X as l}from"./XAxis-CfYq8CYP.js";import{Y as h}from"./YAxis-DvTqNpF4.js";import{L as c}from"./Legend-a5BI5DTk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-bh43URPq.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B9WyKUgc.js";import"./redux-toolkit.esm-DeAMI53F.js";import"./index-Css3OBNu.js";import"./index-C8kEbdwq.js";import"./viewport-Qmz63llJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CxX-5FCd.js";import"./index-CchzHWMQ.js";import"./renderedTicksSlice-Bgbc8ph4.js";import"./index-D3mGVc_j.js";import"./fillDefinitions-BlRkNdT4.js";import"./CartesianChart-u2XNR6ec.js";import"./chartDataContext-DvHmwB0q.js";import"./CategoricalChart-CE_0Ki5z.js";import"./once-Cymp7K-m.js";import"./Layer-B5HAtNGw.js";import"./Curve-yhL_7-5h.js";import"./types-DBkjAx3w.js";import"./step-DHeIydRo.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CxsjsA1u.js";import"./useAnimationId-BZbYyIi0.js";import"./dataEntryStyles-DfEIztSn.js";import"./Label-BRfSwrcN.js";import"./Text-DngY6D-s.js";import"./ZIndexLayer-CK233klo.js";import"./ActivePoints-C5grOXfx.js";import"./Dot-DKes4o0Y.js";import"./Symbols-BIHNAQFL.js";import"./symbol-CSW7pokn.js";import"./activeStyles-DObGsjaI.js";import"./ErrorBarContext-DNblaVd1.js";import"./SetGraphicalItem-BLwI5QF_.js";import"./useIsDotOffScreen-Dh0-wa5F.js";import"./ActiveShapeUtils-umPMuJoa.js";import"./useEffectiveDataKey-2wuWXZNd.js";import"./CartesianAxis-BIU72Gvg.js";import"./tags-1ets24TJ.js";import"./getTicks-DRFDsWgw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

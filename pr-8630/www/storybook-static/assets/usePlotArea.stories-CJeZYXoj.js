import{R as t}from"./iframe-1e11vV5p.js";import{x as a}from"./RechartsWrapper-5jzDtKuj.js";import{R as p}from"./zIndexSlice-rFvo2E1D.js";import{C as n}from"./ComposedChart-B6CJQpa0.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Bd9WAw_v.js";import{X as l}from"./XAxis-CkgvADIq.js";import{Y as h}from"./YAxis-xkatJP-4.js";import{L as c}from"./Legend-ChHG_y0s.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DI_R2EkP.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DDN7KbDW.js";import"./redux-toolkit.esm-DEUH5P5M.js";import"./index-DNu5yY4L.js";import"./index-BYhYZVEo.js";import"./polarAxisSelectors-ii9KxPFT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C0DASCQo.js";import"./index-1wzRIb0H.js";import"./renderedTicksSlice-BPP43T8m.js";import"./index-C2kbPmuE.js";import"./fillDefinitions-Blt02Q5D.js";import"./CartesianChart-9NFy5oYC.js";import"./chartDataContext-_YAR3VwK.js";import"./CategoricalChart-CkjIT04H.js";import"./getRadiusAndStrokeWidthFromDot-JvCU-VcN.js";import"./Layer-BuT6GNDu.js";import"./Curve-FfxLL7BE.js";import"./types-C8rFaOri.js";import"./step-wUaPeTjL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BM3_wscp.js";import"./dataEntryStyles-Co2BEJkW.js";import"./Label-GtNzAOhP.js";import"./Text-EI2abP9K.js";import"./ZIndexLayer-B4AtOBlt.js";import"./ActivePoints-DltCAZGo.js";import"./Dot-DVtiPxgY.js";import"./activeStyles-DTkgPncn.js";import"./Symbols-BaZe2wAK.js";import"./symbol-Bfx3ZmSU.js";import"./ErrorBarContext-D43sYYVK.js";import"./SetGraphicalItem-DAv6DhE2.js";import"./ActiveShapeUtils-1mHfaY4z.js";import"./useEffectiveDataKey-DDOGJ3QC.js";import"./CartesianAxis-CD2QUa3X.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

import{R as t}from"./iframe-C-rkHSNG.js";import{x as a}from"./RechartsWrapper-IfbJs7ei.js";import{R as p}from"./zIndexSlice-C0uhX5X3.js";import{C as n}from"./ComposedChart-BgVG8jh4.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CHAzuVil.js";import{X as l}from"./XAxis-D5g9-wFc.js";import{Y as h}from"./YAxis-DJmsssk1.js";import{L as c}from"./Legend-D8p_DShK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-pRXkyr8-.js";import"./get-cmkoey9f.js";import"./axisSelectors-D_M7O9nA.js";import"./redux-toolkit.esm-DdlZuRlH.js";import"./index-B_ciz8ca.js";import"./index-DDvfF1eZ.js";import"./polarAxisSelectors-wQ4sXOrN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJGtw0c3.js";import"./index-Dz8kH4L6.js";import"./index-4HzP58Yk.js";import"./renderedTicksSlice-C7vb8IB5.js";import"./index-D-7-FjpG.js";import"./fillDefinitions-CmzII_yn.js";import"./CartesianChart-CoBRLJ9N.js";import"./chartDataContext-BxWoZgLL.js";import"./CategoricalChart-CsQSlAS_.js";import"./getRadiusAndStrokeWidthFromDot-CvmI36zY.js";import"./Layer-DTGZxjrM.js";import"./Curve-CiECqlKB.js";import"./types-BVLh6r84.js";import"./step-BXknQvVS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CQM63W_5.js";import"./dataEntryStyles-CnhXm-Tk.js";import"./Label-D_1pfrMh.js";import"./Text-BvbeztGN.js";import"./ZIndexLayer-BmB6a_lv.js";import"./ActivePoints-BFlL5srP.js";import"./Dot-CiJmC0NG.js";import"./activeStyles-BHE4nD3d.js";import"./useAnimationId-DJmYVfYg.js";import"./Symbols-DfVHXw67.js";import"./symbol-paEqajQH.js";import"./ErrorBarContext-D7R4dZof.js";import"./SetGraphicalItem-Dmt0vMo-.js";import"./ActiveShapeUtils-DQSFEHz7.js";import"./useEffectiveDataKey-CKBwE42x.js";import"./CartesianAxis-DW0t_9NS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-C3mX-qmi.js";import"./uniqBy-BVtNi6Sl.js";import"./iteratee-BEhF_r-q.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

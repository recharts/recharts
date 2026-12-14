import{R as t}from"./iframe-1EwxExYG.js";import{x as a}from"./RechartsWrapper-BS79IF9X.js";import{R as p}from"./zIndexSlice-CfzkqTYc.js";import{C as n}from"./ComposedChart-B_0Fa1W0.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CmRiJi3e.js";import{X as l}from"./XAxis-Cqv4d4Rf.js";import{Y as h}from"./YAxis-BkejXiMU.js";import{L as c}from"./Legend-D-3UQ1qh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BOx579pB.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DPmkpgGI.js";import"./redux-toolkit.esm-BySMXMQF.js";import"./index-DyQgmsap.js";import"./index-Dw5vzQ6z.js";import"./polarAxisSelectors-DKlZp7oG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VXkJxkjw.js";import"./index-DgKx2zG7.js";import"./renderedTicksSlice-BTJxt3TW.js";import"./index-0Xawwcy8.js";import"./fillDefinitions-BCF3ieOA.js";import"./CartesianChart-Cqfi4l_c.js";import"./chartDataContext-Sh0f6IqM.js";import"./CategoricalChart-BRvAT8vI.js";import"./getRadiusAndStrokeWidthFromDot-CEyj8xLD.js";import"./Layer-9ucCtfHL.js";import"./Curve-BbF6wkwd.js";import"./types-BMC1dAen.js";import"./step-Cdmg9hPe.js";import"./path-BBMZd4YL.js";import"./useAnimationId-XILBT6Lg.js";import"./dataEntryStyles-DqyURduo.js";import"./Label-BtYmWQnM.js";import"./Text-Ci-cAyO3.js";import"./ZIndexLayer-DV9YueHF.js";import"./ActivePoints-LF9a9klp.js";import"./Dot-9eF74Pbe.js";import"./activeStyles-Bph5Pxuv.js";import"./Symbols-C5UV3tUC.js";import"./symbol-DHgLlUwe.js";import"./ErrorBarContext-CkqfaLF4.js";import"./SetGraphicalItem-xYY_mKWZ.js";import"./ActiveShapeUtils-zgPHoMVM.js";import"./useEffectiveDataKey-DjYU1aKU.js";import"./CartesianAxis-Ds_zISH2.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

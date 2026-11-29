import{R as t}from"./iframe-Ci0SbxL1.js";import{z as a}from"./RechartsWrapper-BbzhZTQk.js";import{R as p}from"./zIndexSlice-Dc5NTPb-.js";import{C as n}from"./ComposedChart-Bi835KLK.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CfcDyQDZ.js";import{X as l}from"./XAxis-lXVpcdL_.js";import{Y as h}from"./YAxis-DrfK8opl.js";import{L as c}from"./Legend-XdJYVQLU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DlDdOAOd.js";import"./get-CjriyByo.js";import"./axisSelectors-Icf_7UbH.js";import"./redux-toolkit.esm-Bwgt0U7_.js";import"./index-Bf9xwcAz.js";import"./index-CDaOesY1.js";import"./polarAxisSelectors-QgW26bOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CJgxpDQ6.js";import"./index-DQW2z4d_.js";import"./index-CMpX3R_8.js";import"./renderedTicksSlice-CtkpaDGd.js";import"./index-LfDdl98h.js";import"./fillDefinitions-CL0bqzBS.js";import"./CartesianChart-Ca9M-EjG.js";import"./chartDataContext-BSNlWD0r.js";import"./CategoricalChart-BKLDMkO5.js";import"./getRadiusAndStrokeWidthFromDot-BpF3dnaX.js";import"./Layer-p1PR4-xs.js";import"./Curve-B9xjoc0g.js";import"./types-B-KzsPJL.js";import"./step-CabOX8bn.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-C_lEgU9m.js";import"./Label-BJgiJaqx.js";import"./Text-sjIB-M7z.js";import"./ZIndexLayer-DBMKnfZP.js";import"./ActivePoints-xVTFI9ma.js";import"./Dot-CiGWIWZx.js";import"./activeStyles-BRiCUxeh.js";import"./useAnimationId-DiF8E3eS.js";import"./Symbols-ClLVqWx0.js";import"./symbol-sbq98L93.js";import"./ErrorBarContext-FaOTdZHF.js";import"./SetGraphicalItem-DfXSrpOr.js";import"./ActiveShapeUtils-B6ie2uje.js";import"./useEffectiveDataKey-X6_5O-o9.js";import"./CartesianAxis-KXIh7UdN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-DpqffFFY.js";import"./uniqBy-BEGVuYzU.js";import"./iteratee-BVjn98sy.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

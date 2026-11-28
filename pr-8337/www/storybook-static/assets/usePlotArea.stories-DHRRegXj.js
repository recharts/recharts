import{R as t}from"./iframe-DH3RJcHd.js";import{z as a}from"./RechartsWrapper-BjTM2veI.js";import{R as p}from"./zIndexSlice-CG27LI3b.js";import{C as n}from"./ComposedChart-41yysdlf.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BR4FgNxP.js";import{X as l}from"./XAxis-BVRlEKwL.js";import{Y as h}from"./YAxis-BQTpFtN5.js";import{L as c}from"./Legend-B51wIYeH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dal177Zv.js";import"./get-CjriyByo.js";import"./axisSelectors-C7ljRB99.js";import"./redux-toolkit.esm-DbIt4ahr.js";import"./index-BnkHnNQ8.js";import"./index-BXYaPA1-.js";import"./polarAxisSelectors-BBz2k2LV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Ddbi3Gz0.js";import"./index-BEshHnD8.js";import"./index-Ce9M9HA9.js";import"./renderedTicksSlice-Dscrx8Mj.js";import"./index-Cs7MR0m0.js";import"./fillDefinitions-m4wFbHsR.js";import"./CartesianChart-HDfUEmai.js";import"./chartDataContext-CkQE2VBQ.js";import"./CategoricalChart-BVtkoOaw.js";import"./getRadiusAndStrokeWidthFromDot-CxsPvYKK.js";import"./Layer-DDIEv7eb.js";import"./Curve-BgOIMJsV.js";import"./types-DLLJ5ijs.js";import"./step-DliQfGlM.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BWzcbeSc.js";import"./Label-BvpaV5nM.js";import"./Text-a0WSZrfg.js";import"./ZIndexLayer-D_1ArbH6.js";import"./ActivePoints-6h0r56k-.js";import"./Dot-D7Lu_nKv.js";import"./activeStyles-kMZiZ_xM.js";import"./useAnimationId-lRIGQtsk.js";import"./Symbols-DO0LYaQz.js";import"./symbol-CvNwPhzJ.js";import"./ErrorBarContext-C5VgpRDI.js";import"./SetGraphicalItem-tNoBMldf.js";import"./ActiveShapeUtils-fMQV70Wb.js";import"./useEffectiveDataKey-BCL5SklG.js";import"./CartesianAxis-VD4BSmY1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-Bza8zHMg.js";import"./uniqBy-pvvvuTyS.js";import"./iteratee-B7xClAMS.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

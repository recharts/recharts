import{R as e}from"./iframe-DH3RJcHd.js";import{R as i}from"./zIndexSlice-CG27LI3b.js";import{C as n}from"./ComposedChart-41yysdlf.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Bp91CBYz.js";import{X as s}from"./XAxis-BVRlEKwL.js";import{Y as c}from"./YAxis-BQTpFtN5.js";import{L as d}from"./Line-BR4FgNxP.js";import{R as g}from"./ReferenceLine-BEKbLqSF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dal177Zv.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DbIt4ahr.js";import"./index-BnkHnNQ8.js";import"./index-BXYaPA1-.js";import"./RechartsWrapper-BjTM2veI.js";import"./axisSelectors-C7ljRB99.js";import"./polarAxisSelectors-BBz2k2LV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Ddbi3Gz0.js";import"./index-BEshHnD8.js";import"./index-Ce9M9HA9.js";import"./renderedTicksSlice-Dscrx8Mj.js";import"./index-Cs7MR0m0.js";import"./fillDefinitions-m4wFbHsR.js";import"./CartesianChart-HDfUEmai.js";import"./chartDataContext-CkQE2VBQ.js";import"./CategoricalChart-BVtkoOaw.js";import"./CartesianAxis-VD4BSmY1.js";import"./Layer-DDIEv7eb.js";import"./Text-a0WSZrfg.js";import"./ZIndexLayer-D_1ArbH6.js";import"./Label-BvpaV5nM.js";import"./types-DLLJ5ijs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-CxsPvYKK.js";import"./Curve-BgOIMJsV.js";import"./step-DliQfGlM.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BWzcbeSc.js";import"./ActivePoints-6h0r56k-.js";import"./Dot-D7Lu_nKv.js";import"./activeStyles-kMZiZ_xM.js";import"./useAnimationId-lRIGQtsk.js";import"./Symbols-DO0LYaQz.js";import"./symbol-CvNwPhzJ.js";import"./ErrorBarContext-C5VgpRDI.js";import"./SetGraphicalItem-tNoBMldf.js";import"./ActiveShapeUtils-fMQV70Wb.js";import"./useEffectiveDataKey-BCL5SklG.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};

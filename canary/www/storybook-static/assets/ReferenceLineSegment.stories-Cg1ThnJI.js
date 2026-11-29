import{R as e}from"./iframe-Ci0SbxL1.js";import{R as i}from"./zIndexSlice-Dc5NTPb-.js";import{C as n}from"./ComposedChart-Bi835KLK.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CtE5LJFX.js";import{X as s}from"./XAxis-lXVpcdL_.js";import{Y as c}from"./YAxis-DrfK8opl.js";import{L as d}from"./Line-CfcDyQDZ.js";import{R as g}from"./ReferenceLine-yDt7haCH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DlDdOAOd.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Bwgt0U7_.js";import"./index-Bf9xwcAz.js";import"./index-CDaOesY1.js";import"./RechartsWrapper-BbzhZTQk.js";import"./axisSelectors-Icf_7UbH.js";import"./polarAxisSelectors-QgW26bOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CJgxpDQ6.js";import"./index-DQW2z4d_.js";import"./index-CMpX3R_8.js";import"./renderedTicksSlice-CtkpaDGd.js";import"./index-LfDdl98h.js";import"./fillDefinitions-CL0bqzBS.js";import"./CartesianChart-Ca9M-EjG.js";import"./chartDataContext-BSNlWD0r.js";import"./CategoricalChart-BKLDMkO5.js";import"./CartesianAxis-KXIh7UdN.js";import"./Layer-p1PR4-xs.js";import"./Text-sjIB-M7z.js";import"./ZIndexLayer-DBMKnfZP.js";import"./Label-BJgiJaqx.js";import"./types-B-KzsPJL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BpF3dnaX.js";import"./Curve-B9xjoc0g.js";import"./step-CabOX8bn.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-C_lEgU9m.js";import"./ActivePoints-xVTFI9ma.js";import"./Dot-CiGWIWZx.js";import"./activeStyles-BRiCUxeh.js";import"./useAnimationId-DiF8E3eS.js";import"./Symbols-ClLVqWx0.js";import"./symbol-sbq98L93.js";import"./ErrorBarContext-FaOTdZHF.js";import"./SetGraphicalItem-DfXSrpOr.js";import"./ActiveShapeUtils-B6ie2uje.js";import"./useEffectiveDataKey-X6_5O-o9.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

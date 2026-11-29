import{R as e}from"./iframe-CO3UCSAc.js";import{R as i}from"./zIndexSlice-d6pTsHzp.js";import{C as n}from"./ComposedChart-Hyz0udBU.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-C18Ocku-.js";import{X as s}from"./XAxis-DXZMGDyx.js";import{Y as c}from"./YAxis-Oxe6mgJu.js";import{L as d}from"./Line-DAu7-Dft.js";import{R as g}from"./ReferenceLine-Bbq59C9l.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CM3ZDzuK.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C-Puf2OE.js";import"./index-BEKGBnKF.js";import"./index-DuNkki4X.js";import"./RechartsWrapper-CE8GNbIV.js";import"./axisSelectors-CuuzA6sc.js";import"./polarAxisSelectors-BZzT8Pvg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-wtMlVfUj.js";import"./index-BfD2oU_C.js";import"./index-D4QkNt6n.js";import"./renderedTicksSlice-Br1wHPHE.js";import"./index-Da_L_DUA.js";import"./fillDefinitions-X7wLCVrW.js";import"./CartesianChart-BpLXo0Nw.js";import"./chartDataContext-Be6nBYjg.js";import"./CategoricalChart-y-juOPtK.js";import"./CartesianAxis-RDrxPGgg.js";import"./Layer-BBXpV0x3.js";import"./Text-C-CTzMyY.js";import"./ZIndexLayer-B-kJykiW.js";import"./Label-BAdXAjJe.js";import"./types-hONSiQOL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BXbJvv-o.js";import"./Curve-Cpzo8JtF.js";import"./step-BJ9sisGC.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BjzduAmI.js";import"./ActivePoints-uR3lTmc9.js";import"./Dot-flVmehON.js";import"./activeStyles-BJlQaeO2.js";import"./useAnimationId-B-UBeroE.js";import"./Symbols-BBdcxskV.js";import"./symbol-BGF8vDse.js";import"./ErrorBarContext-Dggu6d8P.js";import"./SetGraphicalItem-DUS8Q7p8.js";import"./ActiveShapeUtils-CEPZ9GUj.js";import"./useEffectiveDataKey-ClEGG6tV.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

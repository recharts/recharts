import{R as e}from"./iframe-CxxKI_vE.js";import{R as i}from"./zIndexSlice-B3x-GMNU.js";import{C as n}from"./ComposedChart--trBw1tY.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DXJIzulr.js";import{X as s}from"./XAxis-DPUFoVFM.js";import{Y as c}from"./YAxis-CPz6Ye9M.js";import{L as d}from"./Line-C2oXpneN.js";import{R as g}from"./ReferenceLine-Bi6AhNVH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdWfaGo8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D_6We1WT.js";import"./index-BFXyzy6E.js";import"./index-CBo0_-UO.js";import"./RechartsWrapper-53XTqX1c.js";import"./axisSelectors-gFtuZuPz.js";import"./polarAxisSelectors-m7mGXrox.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CpBjuRnO.js";import"./index-BKp-g8Si.js";import"./renderedTicksSlice-j_BE-NCT.js";import"./index-wkQ9DorS.js";import"./fillDefinitions-B_m0v1by.js";import"./CartesianChart-Cf-B-t_J.js";import"./chartDataContext-CRRnZgkg.js";import"./CategoricalChart-BrT7p9EQ.js";import"./CartesianAxis-QuojV2CP.js";import"./tags-1ets24TJ.js";import"./Layer-Biv6MuJD.js";import"./Text-jIvPJ9SX.js";import"./ZIndexLayer-Cw0ERWQc.js";import"./Label-BClXFDzS.js";import"./types-C5FEuamj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-DrOrdgef.js";import"./dataEntryStyles-BE8KM2Ts.js";import"./Curve-D-vNvA7M.js";import"./step-DIS7I0qx.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BME38BFz.js";import"./ActivePoints-CaMZO1Rc.js";import"./Dot-f8XvM9Mt.js";import"./Symbols-CJvyB_Ry.js";import"./symbol-B7GUMnLH.js";import"./activeStyles-DKaGy7q1.js";import"./ErrorBarContext-DnUxO9Pd.js";import"./SetGraphicalItem-DtaoZvoV.js";import"./ActiveShapeUtils-Lplzo8Hn.js";import"./useEffectiveDataKey-DlzBWNwf.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

import{R as e}from"./iframe-DfjJYGTg.js";import{R as i}from"./zIndexSlice-CQfMCuhH.js";import{C as n}from"./ComposedChart-BVnh8Ms2.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-IJaFE5kh.js";import{X as s}from"./XAxis-BMPNbOzF.js";import{Y as c}from"./YAxis-Biav-Mvg.js";import{L as d}from"./Line-tgnELAxu.js";import{R as g}from"./ReferenceLine-CBd0ZCpo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DjQa5-w1.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dja2qD2Z.js";import"./index-DLiVfZ2W.js";import"./index-BxvR_YGV.js";import"./RechartsWrapper-C7dktUaY.js";import"./axisSelectors-DCRV_GaE.js";import"./polarAxisSelectors-_7AGvaHa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CxCxHG5r.js";import"./index-DiR3BzbP.js";import"./index-Bkh14Vbm.js";import"./renderedTicksSlice-D_HV0mkP.js";import"./index-Cx4rkML3.js";import"./fillDefinitions-0UAh8ZQW.js";import"./CartesianChart-Bil_lTjC.js";import"./chartDataContext-BO9a12oX.js";import"./CategoricalChart-C64VISuP.js";import"./CartesianAxis-BtcnveBE.js";import"./Layer-S1buH47x.js";import"./Text-Do_eUkW_.js";import"./ZIndexLayer-Dk3-x2Da.js";import"./Label-D6kZGfa2.js";import"./types-BfWLb-1E.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-1ZYYksrv.js";import"./Curve-Bh3l21kP.js";import"./step-Ckb7EF3c.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DS4iTHme.js";import"./dataEntryStyles-CPJmlH2W.js";import"./ActivePoints-CVqYTrGg.js";import"./Dot-DkrcSyGe.js";import"./activeStyles-DLg0t3p_.js";import"./useAnimationId-CjdXgNhN.js";import"./Symbols-CQGkd0Qp.js";import"./symbol-DduyAikt.js";import"./ErrorBarContext-BYPKjOnh.js";import"./SetGraphicalItem-DtvPyFE2.js";import"./ActiveShapeUtils-CuLsyNRh.js";import"./useEffectiveDataKey-r_8cXpYw.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};

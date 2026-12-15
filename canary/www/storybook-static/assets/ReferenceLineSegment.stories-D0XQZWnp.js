import{R as e}from"./iframe-BWxgDquU.js";import{R as i}from"./zIndexSlice-D65TrB-z.js";import{C as n}from"./ComposedChart-BMHb3ok6.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Cb4_DtDw.js";import{X as s}from"./XAxis-CkOPUB0r.js";import{Y as c}from"./YAxis-Dm3JKWpr.js";import{L as d}from"./Line-DY_xuGbb.js";import{R as g}from"./ReferenceLine-DWMDjSz_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1yE002U.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVYwXG4g.js";import"./index-DSv_Hznu.js";import"./index-CygqkNHA.js";import"./RechartsWrapper-CZe1xViF.js";import"./axisSelectors-C2zUtcIw.js";import"./polarAxisSelectors-CLqmoOE_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-nQLRJi3q.js";import"./index-CTMPsocT.js";import"./renderedTicksSlice-BNw9uIed.js";import"./index-BJ9LTEem.js";import"./fillDefinitions-CydY9E-J.js";import"./CartesianChart-CnynPRWJ.js";import"./chartDataContext-r2uX4kMT.js";import"./CategoricalChart-fz0JSKQc.js";import"./CartesianAxis-DdU_C8_e.js";import"./tags-1ets24TJ.js";import"./Layer-DRCBnH0c.js";import"./Text-D-gBizvA.js";import"./ZIndexLayer-CclaEQAp.js";import"./Label-DTaBbQws.js";import"./types-Brg_LDb3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DSAA0-cq.js";import"./Curve-BT-RfFuG.js";import"./step-Da3mqgJZ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CVFmVX72.js";import"./dataEntryStyles-Co_VzMGe.js";import"./ActivePoints-CIIeZAq8.js";import"./Dot-CkE2V3NK.js";import"./activeStyles-H1-HBSo5.js";import"./Symbols-j1Wh1IE9.js";import"./symbol-BBvqZDkm.js";import"./ErrorBarContext-8m__dB4S.js";import"./SetGraphicalItem-tE-reWPp.js";import"./ActiveShapeUtils-DHV33kPA.js";import"./useEffectiveDataKey-CeBJcU-3.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

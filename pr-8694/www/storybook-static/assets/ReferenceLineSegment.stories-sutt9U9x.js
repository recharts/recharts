import{R as e}from"./iframe-D5Xr33AB.js";import{R as i}from"./zIndexSlice-C23qqkJF.js";import{C as n}from"./ComposedChart-BxvT4WTx.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BN--0u_c.js";import{X as s}from"./XAxis-w9jTGMzC.js";import{Y as c}from"./YAxis-CeeKodZS.js";import{L as d}from"./Line-Blgi41KN.js";import{R as g}from"./ReferenceLine-DQ7OLKSG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qgS4s7qC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-aMuwYEcr.js";import"./index-51tLNLJi.js";import"./index-Dv5-urMY.js";import"./RechartsWrapper-CG5Gdu3N.js";import"./axisSelectors-DI1Vmp99.js";import"./polarAxisSelectors-BoLn90oE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DbIyYOR2.js";import"./index-DvxtR3sU.js";import"./renderedTicksSlice-DbpONdo6.js";import"./index-rpcnA_GR.js";import"./fillDefinitions-hFWucCTx.js";import"./CartesianChart-CS8HNAqv.js";import"./chartDataContext-BI-Kfxc3.js";import"./CategoricalChart-kmiFSmQm.js";import"./CartesianAxis-DEr48Rrt.js";import"./tags-1ets24TJ.js";import"./Layer-BINpexgP.js";import"./Text-BU7fSMOR.js";import"./ZIndexLayer-DOb4iFUm.js";import"./Label-B9ejAx1F.js";import"./types-Bd3x6ln9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-pi7LAg0H.js";import"./dataEntryStyles-CPE4VmFD.js";import"./Curve-B_EfMbKb.js";import"./step-CU9IFdxy.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DhontOU2.js";import"./ActivePoints-DwkR3V_8.js";import"./Dot--jXTetW_.js";import"./Symbols-BsHLwXqO.js";import"./symbol-Br5CinO9.js";import"./activeStyles-DOg70f_t.js";import"./ErrorBarContext-m5WHk6BI.js";import"./SetGraphicalItem-DFifARCd.js";import"./ActiveShapeUtils-DCzRx26c.js";import"./useEffectiveDataKey-1rXZhOZX.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

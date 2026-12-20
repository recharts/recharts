import{R as e}from"./iframe-C4D6umSF.js";import{R as i}from"./zIndexSlice-Dpj3K3HG.js";import{C as n}from"./ComposedChart-BBSBY0Pu.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CwLgII8t.js";import{X as s}from"./XAxis-MPWl1vSQ.js";import{Y as c}from"./YAxis-Bl_AS_p_.js";import{L as d}from"./Line-CpT77Ry1.js";import{R as g}from"./ReferenceLine-CBVfgkAm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-cIEmhIQb.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CqWKusGE.js";import"./index-CYoiTywk.js";import"./index-C7EuyErn.js";import"./RechartsWrapper-B1obIGPp.js";import"./axisSelectors-Bam__OHV.js";import"./polarAxisSelectors-_sGPMHw3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DvJhDwDo.js";import"./index-UDZfCN6h.js";import"./renderedTicksSlice-CSnBOxk2.js";import"./index-B9uxeUv0.js";import"./fillDefinitions-WqcpO2TD.js";import"./CartesianChart-Cksh85bV.js";import"./chartDataContext-CcnnyqKA.js";import"./CategoricalChart-DpcllboN.js";import"./CartesianAxis-BXLBBvab.js";import"./tags-1ets24TJ.js";import"./Layer-ByaqoHUO.js";import"./Text-nm5T_-yg.js";import"./ZIndexLayer-i9bkRWfC.js";import"./Label-B1xJ3MOM.js";import"./types-CuJ7im-L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-BAbAHVJ4.js";import"./dataEntryStyles-YJ6Zm2kX.js";import"./Curve-C8c2hDC9.js";import"./step-BKAWmPiv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ldqBvHFm.js";import"./ActivePoints-1X1RxCuB.js";import"./Dot-K4AkKLkW.js";import"./Symbols-CfKfHV_f.js";import"./symbol-BWlGUZZ5.js";import"./activeStyles-XiuUxhqZ.js";import"./ErrorBarContext-DRq3ujak.js";import"./SetGraphicalItem-BRkUZ6Tq.js";import"./ActiveShapeUtils-Bc6lPwbf.js";import"./useEffectiveDataKey-4x01fZIe.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

import{R as e}from"./iframe-BJZhRsyv.js";import{R as i}from"./zIndexSlice-C36yjPLH.js";import{C as n}from"./ComposedChart-CUFnkTcr.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-Ck-wt9U3.js";import{X as s}from"./XAxis-Ci-fO--U.js";import{Y as c}from"./YAxis-CxMrTe1N.js";import{L as d}from"./Line-LTOAQ_GH.js";import{R as g}from"./ReferenceLine-rmWUwv2i.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdQysUw-.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CVlviJTJ.js";import"./index-B2VYQxGA.js";import"./index-DUgek9zJ.js";import"./RechartsWrapper-BfO54eN0.js";import"./axisSelectors-CJ9ekwVw.js";import"./viewport-D0uYmcel.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D_rHVzk7.js";import"./index-CmWgBNAu.js";import"./renderedTicksSlice-D-CVZSFd.js";import"./index-CS5MT2bH.js";import"./fillDefinitions-Bd9iCntV.js";import"./CartesianChart-BjBr9hQD.js";import"./chartDataContext-DMvCyWgw.js";import"./CategoricalChart-DahoFsJL.js";import"./getTicks-Bw0pKRoe.js";import"./Text-BxdeqI6U.js";import"./ZIndexLayer-CkUF7nW3.js";import"./CartesianAxis-b49qkUUs.js";import"./tags-1ets24TJ.js";import"./Layer-CjPbiK0t.js";import"./Label-CrIJNSNW.js";import"./types-DsUcbWsm.js";import"./zoomAnimationRegistry-a6o5zbrv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BBOoFadH.js";import"./step-6TQ9rSno.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CY4FKmMP.js";import"./dataEntryStyles-B7murptv.js";import"./ActivePoints-E5iKfVPa.js";import"./Dot-wYYtqTU_.js";import"./Symbols-Bdt7pA3g.js";import"./symbol-vRnFI3FC.js";import"./activeStyles-CXQDFgPL.js";import"./ErrorBarContext-D9KKlgpL.js";import"./SetGraphicalItem-B4qtj8f1.js";import"./useIsDotOffScreen-CtsanVZj.js";import"./ActiveShapeUtils-CD0ahvdE.js";import"./useEffectiveDataKey-B0AzYyqH.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};

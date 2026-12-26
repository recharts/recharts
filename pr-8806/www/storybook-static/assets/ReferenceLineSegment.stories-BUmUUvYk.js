import{R as e}from"./iframe-B5PIMhaO.js";import{R as i}from"./zIndexSlice-DG3QQYQ_.js";import{C as n}from"./ComposedChart-CWtZ5fuG.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-DnVBJBw4.js";import{X as s}from"./XAxis-BIuK5US-.js";import{Y as c}from"./YAxis-BEMLsYag.js";import{L as d}from"./Line-C9rdRU9l.js";import{R as g}from"./ReferenceLine-B5kyOBOt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BvRQ5GC2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DS0RrPre.js";import"./index-CluwFTu_.js";import"./index-D9TBnxl1.js";import"./RechartsWrapper-BRUF3hpR.js";import"./axisSelectors-DozcqWHe.js";import"./viewport-BWZ6fjbP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-fSG8WKK1.js";import"./index-D836eFXJ.js";import"./renderedTicksSlice-cb_Ll5co.js";import"./index-Bal3-ZBs.js";import"./fillDefinitions-CY2ZwvAT.js";import"./CartesianChart-DLnkWsKM.js";import"./chartDataContext-BoV20NFA.js";import"./CategoricalChart-CGjmywrO.js";import"./getTicks-CbDZQY7T.js";import"./Text-wqU9-XbC.js";import"./ZIndexLayer-CdIHwnAB.js";import"./CartesianAxis-oBNZ1iS_.js";import"./tags-1ets24TJ.js";import"./Layer-Dknfundc.js";import"./Label-Bm1FeSNs.js";import"./types-DqPeCamK.js";import"./zoomAnimationRegistry-krozGg96.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-Cxdrmgji.js";import"./step-D7sij32V.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ZKpYxT6V.js";import"./dataEntryStyles-D58zXSBU.js";import"./ActivePoints-YqdHkuxm.js";import"./Dot-qB1pTEEq.js";import"./Symbols-CYtRCA8H.js";import"./symbol-DdX7htoy.js";import"./activeStyles-DuFeQuBE.js";import"./ErrorBarContext-Cx_lfvtT.js";import"./SetGraphicalItem-BCQO-gqK.js";import"./useIsDotOffScreen-CNxrPdT1.js";import"./ActiveShapeUtils-Bs8b6uGf.js";import"./useEffectiveDataKey-qinnSO25.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

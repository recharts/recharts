import{R as e}from"./iframe-BBMn1sxJ.js";import{R as i}from"./zIndexSlice-BsYm3ca8.js";import{C as n}from"./ComposedChart-CI6aQ44V.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CA_ZuzoE.js";import{X as s}from"./XAxis-nr-TMtuL.js";import{Y as c}from"./YAxis-B1wcDhKs.js";import{L as d}from"./Line-1Tk7TO-4.js";import{R as g}from"./ReferenceLine-B8TE4A-V.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1RmXFzF.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CazJxYIw.js";import"./index-DCXpTumE.js";import"./index-CmARLYLX.js";import"./RechartsWrapper-BsZdc5Cy.js";import"./axisSelectors-DK-i1GTJ.js";import"./polarAxisSelectors-BZAPUgQG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B2-3Q3Bt.js";import"./index-Cu_yUqPy.js";import"./index-BhEOFIYq.js";import"./renderedTicksSlice-C9sIDMrY.js";import"./index-BqcaAYTD.js";import"./fillDefinitions-CTa9QSD1.js";import"./CartesianChart-CE8V7v6N.js";import"./chartDataContext-BEM04aSA.js";import"./CategoricalChart-bIOYmOUA.js";import"./CartesianAxis-7dXThshP.js";import"./Layer-Bky8oXn0.js";import"./Text-Cz9n4Zt4.js";import"./ZIndexLayer-CxD8YhiQ.js";import"./Label-kOCJotbI.js";import"./types-B1lFUxwx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CtnWAUZ-.js";import"./Curve-Dmmo_wNe.js";import"./step-Dw86NFZ0.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DmKgQHqK.js";import"./dataEntryStyles-C7d4Ga8I.js";import"./ActivePoints--plJf-15.js";import"./Dot-Ceklb5fv.js";import"./activeStyles-CkmBcNQE.js";import"./useAnimationId-DEBmBj8j.js";import"./Symbols-WtmLs2-E.js";import"./symbol-Clh_7XbM.js";import"./ErrorBarContext-CiUhG46Q.js";import"./SetGraphicalItem-DiduNBlw.js";import"./ActiveShapeUtils-EKLN1X_D.js";import"./useEffectiveDataKey-C1Ryc0Zq.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

import{R as e}from"./iframe-BYw1vQXE.js";import{R as i}from"./zIndexSlice-BiuY3UCH.js";import{C as n}from"./ComposedChart-CKipoRNP.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DNM-mH1I.js";import{X as s}from"./XAxis-DvaNBfvP.js";import{Y as c}from"./YAxis-Bh1-84hh.js";import{L as d}from"./Line-CGtS-KQK.js";import{R as g}from"./ReferenceLine-CoqPrbMW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Iii6Xr.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-uo27zjqU.js";import"./index-DPRN1u_1.js";import"./index-DDqXG5RE.js";import"./RechartsWrapper-CBQAwB35.js";import"./axisSelectors-YWnrHoUe.js";import"./polarAxisSelectors-B9oF3Mov.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CwzVd2il.js";import"./index-BVT4pf0j.js";import"./index-C0OyPTz2.js";import"./renderedTicksSlice-DbQlfvxb.js";import"./index-BZxXaJzV.js";import"./fillDefinitions-C-EPq_FB.js";import"./CartesianChart-DDMlKWLO.js";import"./chartDataContext-B-Ycm7Px.js";import"./CategoricalChart-BIDPcgSM.js";import"./CartesianAxis-CeaxSTqW.js";import"./Layer-CYxANzaP.js";import"./Text-DNo-lGGk.js";import"./ZIndexLayer-C19kR_lf.js";import"./Label-CaQT8rnQ.js";import"./types--0kwafPt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BQ0YjJ5K.js";import"./Curve-BSF928yP.js";import"./step-BISYuuTh.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-x35nlkqy.js";import"./dataEntryStyles-CuFbejt8.js";import"./ActivePoints-CGChLvTM.js";import"./Dot-CI2LWbl8.js";import"./activeStyles-COisyOAW.js";import"./useAnimationId-Bx_BE1g1.js";import"./Symbols-CQAYP1ur.js";import"./symbol-D9IRPnlK.js";import"./ErrorBarContext-iBXzlKYg.js";import"./SetGraphicalItem-CKRf7jAC.js";import"./ActiveShapeUtils-DPKHGza7.js";import"./useEffectiveDataKey-peqDNkXf.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

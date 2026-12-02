import{R as e}from"./iframe-BfzIQHGG.js";import{R as i}from"./zIndexSlice-GBpCxI1D.js";import{C as n}from"./ComposedChart-DksB9m3M.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-xU3kJ4I4.js";import{X as s}from"./XAxis--zTm5vNr.js";import{Y as c}from"./YAxis-BRq_Or8T.js";import{L as d}from"./Line-Cy5sERpf.js";import{R as g}from"./ReferenceLine-BT6BWcVf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yOaJrwjR.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DY1eJaNR.js";import"./index-BGr50Yd8.js";import"./index-CNjAtr_T.js";import"./RechartsWrapper-B95_nW0E.js";import"./axisSelectors-BGFsVo4l.js";import"./polarAxisSelectors-fjTHClRI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CBLH7H9-.js";import"./index-CfotpF01.js";import"./index-C3rW0vIU.js";import"./renderedTicksSlice-DwhNS_Wp.js";import"./index-Dt7RoKV6.js";import"./fillDefinitions-t1v2mkly.js";import"./CartesianChart-C5GeVw46.js";import"./chartDataContext-C37yUBDb.js";import"./CategoricalChart-Cs6j6uEK.js";import"./CartesianAxis-DWiEgWU7.js";import"./Layer-CVKMKJCN.js";import"./Text-17QF-C_w.js";import"./ZIndexLayer-ZqO_EFEX.js";import"./Label-OfKf3V_n.js";import"./types-DxKs4Dli.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BVvIVXkJ.js";import"./Curve-BM8VgfVw.js";import"./step-4z-QjKKS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B0PGl5cm.js";import"./dataEntryStyles-CF4l4UwA.js";import"./ActivePoints-D-yIrspl.js";import"./Dot-Zqf0qj73.js";import"./activeStyles-B2bcr51b.js";import"./useAnimationId-o4ZF7h-e.js";import"./Symbols-DDETMCdN.js";import"./symbol-DIRolr_G.js";import"./ErrorBarContext-DOjV6xsD.js";import"./SetGraphicalItem-CbC-_YXZ.js";import"./ActiveShapeUtils-DnmSEhB_.js";import"./useEffectiveDataKey-BoHjZXlv.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

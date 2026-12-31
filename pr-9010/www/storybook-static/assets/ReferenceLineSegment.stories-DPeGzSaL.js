import{R as e}from"./iframe-DOFXBUHC.js";import{R as i}from"./zIndexSlice-CRbPziY0.js";import{C as n}from"./ComposedChart-FRJKyxz0.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-CBy2a1eD.js";import{X as s}from"./XAxis-CMHs6tXJ.js";import{Y as c}from"./YAxis-BOYoBhsd.js";import{L as d}from"./Line-BMAQhuLJ.js";import{R as g}from"./ReferenceLine-BAJ3XBoR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C6UvMeQz.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C7KX7jYx.js";import"./index-BW89aQyO.js";import"./index-D5_-e1Oz.js";import"./RechartsWrapper-C3hf4TPu.js";import"./axisSelectors-Qg4Mp-0P.js";import"./viewport-DXhPeylc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj70pP2N.js";import"./index-BSg0n_5S.js";import"./renderedTicksSlice-0rA5DK-n.js";import"./index-BNjXr2vn.js";import"./fillDefinitions-DtBPar-K.js";import"./CartesianChart-C5_HzZiC.js";import"./chartDataContext-xqTdmFEK.js";import"./CategoricalChart-CTgFpcTU.js";import"./getTicks-BC1GB_En.js";import"./Text-BwBxeqXo.js";import"./ZIndexLayer-DHoUqX5-.js";import"./CartesianAxis-Bd6ttHxq.js";import"./tags-1ets24TJ.js";import"./Layer-CWz3nSCI.js";import"./Label-Baf5i-rt.js";import"./types-ByodU_vx.js";import"./zoomAnimationRegistry-C6rfwx3T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DrtDPutl.js";import"./step-CmhrrOkn.js";import"./path-BBMZd4YL.js";import"./useAnimationId-bDF2df1P.js";import"./dataEntryStyles-B2aTvo1A.js";import"./ActivePoints-CyFDICuS.js";import"./Dot-Bw0j5Usk.js";import"./Symbols-C8KMTkE2.js";import"./symbol-RmSAtndt.js";import"./activeStyles-DpOhk2Cj.js";import"./ErrorBarContext-bU43SUoB.js";import"./SetGraphicalItem-DC1lCmSE.js";import"./useIsDotOffScreen-C8ratADd.js";import"./ActiveShapeUtils-aK8Q3Fth.js";import"./useEffectiveDataKey-pxhFCUx2.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

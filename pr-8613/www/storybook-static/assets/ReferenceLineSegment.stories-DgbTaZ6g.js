import{R as e}from"./iframe-C6bib6iR.js";import{R as i}from"./zIndexSlice-BUDz7m2f.js";import{C as n}from"./ComposedChart-LaVRRTDk.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CzGdw2T4.js";import{X as s}from"./XAxis-DhMeNbtD.js";import{Y as c}from"./YAxis-DW32jGzv.js";import{L as d}from"./Line-CBHGzneK.js";import{R as g}from"./ReferenceLine-DibTCoJi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-lOtACm-c.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BE-Nx4jR.js";import"./index-C17quOFm.js";import"./index-dA2KoviY.js";import"./RechartsWrapper-BcEH1IKH.js";import"./axisSelectors-Cr5_xkvi.js";import"./polarAxisSelectors-BvfYfZkZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-OAub5fTd.js";import"./index-BlTwU4dy.js";import"./renderedTicksSlice-CxpZ1O1X.js";import"./index-Dv4FZQFI.js";import"./fillDefinitions-BQiXExEN.js";import"./CartesianChart-BATr-Cbp.js";import"./chartDataContext-CIc7dPdH.js";import"./CategoricalChart-C8MuSSBj.js";import"./CartesianAxis-GteiAJvb.js";import"./tags-1ets24TJ.js";import"./Layer-DprsjWbu.js";import"./Text-4e9EJsPR.js";import"./ZIndexLayer-BexQtvJw.js";import"./Label-ByYHnMYd.js";import"./types-PpyAiVTt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-eDY1-oag.js";import"./dataEntryStyles-F9jntvb3.js";import"./Curve-Zkfo37TJ.js";import"./step-DJt2hs7D.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CUIL3QB3.js";import"./ActivePoints-PISnTJki.js";import"./Dot-tRa_LA1C.js";import"./Symbols-D_tOKILT.js";import"./symbol-B9DxOg5g.js";import"./activeStyles-BvN9IPaW.js";import"./ErrorBarContext-0aHWCT98.js";import"./SetGraphicalItem-C8FQ2_cv.js";import"./ActiveShapeUtils-DENnJQFI.js";import"./useEffectiveDataKey-CJKLwxlQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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

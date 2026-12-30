import{R as e}from"./iframe-DZDrvK1Y.js";import{R as i}from"./zIndexSlice-M9ttmtYv.js";import{C as n}from"./ComposedChart-DFT77fG0.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-C-Cr4T_5.js";import{X as s}from"./XAxis-D7lev62a.js";import{Y as c}from"./YAxis-JbW6nS5I.js";import{L as d}from"./Line-CGauddV-.js";import{R as g}from"./ReferenceLine-DhUr6Pur.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gZDdDty1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbR9P35n.js";import"./index-DOAdxZIu.js";import"./index-CDhxNIcc.js";import"./RechartsWrapper-sJd4hLh1.js";import"./axisSelectors-DSyEGM1L.js";import"./viewport-B_ptTlOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BzggtNDS.js";import"./index-BsVsIUvO.js";import"./renderedTicksSlice-Ciee5RmD.js";import"./index-W3y_eYZb.js";import"./fillDefinitions-CMD7IYRc.js";import"./CartesianChart-O4Iez95R.js";import"./chartDataContext-Cca0MUUv.js";import"./CategoricalChart-CzmtS6_o.js";import"./getTicks-Cr_BNLmP.js";import"./Text-Atd89saA.js";import"./ZIndexLayer-CTA7nHod.js";import"./CartesianAxis-BFhNJNHe.js";import"./tags-1ets24TJ.js";import"./Layer-QzFbAs49.js";import"./Label-DdB4EfG3.js";import"./types-OF_kbAfo.js";import"./zoomAnimationRegistry-Dg4yrkfi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-3Fw4h0Gh.js";import"./step-87Npeaze.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DOo5RkaZ.js";import"./dataEntryStyles-D4dlx2Ib.js";import"./ActivePoints-BZlDUTis.js";import"./Dot-B781q8Oh.js";import"./Symbols-CgbP8c73.js";import"./symbol-hotfgpRx.js";import"./activeStyles-BPmpmTie.js";import"./ErrorBarContext-DbgmGpPB.js";import"./SetGraphicalItem-BE9nfXjJ.js";import"./useIsDotOffScreen-DcgD8lsS.js";import"./ActiveShapeUtils-DG7Y5s1H.js";import"./useEffectiveDataKey-BUxooJfo.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
